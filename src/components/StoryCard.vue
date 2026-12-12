<template>
  <Card3D
    :container-class="'h-full group cursor-pointer'"
    :intensity-scale="milestone.featured ? 1.15 : 1"
  >
    <template #default="{ isHovered }">
      <div
        class="card bg-base-100 border border-base-300 hover:border-primary/60 transition-colors h-full flex flex-col justify-between overflow-hidden relative rounded-2xl"
        :class="{ 'ring-2 ring-primary/40 ring-offset-2 ring-offset-base-100': milestone.featured }"
        @click="storyBookStore.openMilestoneDetail(milestone.id)"
      >
        <!-- Top Media / Visual Cover with Parallax Depth -->
        <div class="relative h-48 overflow-hidden bg-base-200">
          <img
            v-if="milestone.image"
            :src="milestone.image"
            :alt="milestone.title"
            class="w-full h-full object-cover transition-transform duration-700 ease-out"
            :style="{
              transform: isHovered ? 'scale(1.08) translateZ(20px)' : 'scale(1)'
            }"
            loading="lazy"
          />
          <div
            v-else
            class="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10"
          >
            <Icon :icon="milestone.icon" class="text-6xl text-primary/60" />
          </div>

          <!-- Gradient Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-base-100 via-transparent to-black/20" />

          <!-- Top Floating Depth Layer: Year & Category Badges -->
          <div
            class="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none transition-transform duration-300"
            :style="{ transform: isHovered ? 'translateZ(35px)' : 'translateZ(0px)' }"
          >
            <span class="badge badge-neutral shadow-md backdrop-blur-md bg-base-300/90 text-xs font-semibold uppercase tracking-wider px-2.5 py-1">
              <Icon :icon="milestone.icon" class="w-3.5 h-3.5 mr-1 text-primary" />
              {{ milestone.year }}
            </span>

            <span
              class="badge text-xs font-medium px-2.5 py-1 shadow"
              :class="categoryBadgeClass(milestone.category)"
            >
              {{ formatCategory(milestone.category) }}
            </span>
          </div>

          <!-- Featured Indicator if applicable -->
          <div
            v-if="milestone.featured"
            class="absolute bottom-2 right-3 pointer-events-none transition-transform duration-300"
            :style="{ transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)' }"
          >
            <span class="badge badge-warning text-xs font-bold gap-1 shadow">
              <Icon icon="lucide:sparkles" class="w-3 h-3" />
              Signature Memory
            </span>
          </div>
        </div>

        <!-- Card Body with layered depth -->
        <div class="card-body p-5 flex-1 flex flex-col justify-between">
          <!-- Text Header Layer -->
          <div
            class="space-y-2 transition-transform duration-300"
            :style="{ transform: isHovered ? 'translateZ(25px)' : 'translateZ(0px)' }"
          >
            <div class="flex items-center gap-1.5 text-xs text-base-content/60">
              <Icon icon="lucide:calendar" class="w-3.5 h-3.5" />
              <span>{{ milestone.date }}</span>
              <span v-if="milestone.location" class="flex items-center gap-1 ml-2">
                <Icon icon="lucide:map-pin" class="w-3.5 h-3.5 text-secondary" />
                {{ milestone.location }}
              </span>
            </div>

            <h3 class="card-title text-xl font-bold tracking-tight group-hover:text-primary transition-colors leading-tight">
              {{ milestone.title }}
            </h3>

            <p class="text-xs text-base-content/70 italic font-medium">
              "{{ milestone.subtitle }}"
            </p>

            <p class="text-sm text-base-content/80 line-clamp-3 leading-relaxed pt-1">
              {{ milestone.summary }}
            </p>
          </div>

          <!-- Tags list -->
          <div
            class="flex flex-wrap gap-1.5 pt-3 transition-transform duration-300"
            :style="{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }"
          >
            <span
              v-for="tag in milestone.tags"
              :key="tag"
              class="badge badge-sm badge-ghost text-xs hover:badge-primary transition-colors cursor-pointer"
              @click.stop="store.searchQuery = tag"
            >
              #{{ tag }}
            </span>
          </div>

          <!-- Highlight metrics if available -->
          <div
            v-if="milestone.metrics && milestone.metrics.length > 0"
            class="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-base-200 transition-transform duration-300"
            :style="{ transform: isHovered ? 'translateZ(22px)' : 'translateZ(0px)' }"
          >
            <div
              v-for="metric in milestone.metrics"
              :key="metric.label"
              class="bg-base-200/60 rounded-xl px-2.5 py-1.5 text-center"
            >
              <div class="text-xs text-base-content/60 font-medium">{{ metric.label }}</div>
              <div class="text-sm font-bold text-primary">{{ metric.value }}</div>
            </div>
          </div>

          <!-- Footer Actions Layer -->
          <div
            class="card-actions items-center justify-between mt-4 pt-3 border-t border-base-200/80 transition-transform duration-300"
            :style="{ transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)' }"
          >
            <!-- Reaction Counter Button -->
            <!-- <button
              type="button"
              class="btn btn-sm btn-ghost gap-1.5 hover:bg-primary/10 hover:text-primary transition-transform active:scale-95"
              @click.stop="store.addReaction(milestone.id)"
              :title="'Mark this chapter (' + milestone.reactions + ')'"
            >
              <Icon icon="lucide:heart" class="w-4 h-4 text-error fill-error/20" />
              <span class="text-xs font-semibold">{{ milestone.reactions }}</span>
            </button> -->

            <!-- Read Story Book Button -->
            <button
              type="button"
              class="btn btn-sm btn-primary btn-outline group-hover:btn-primary group-hover:text-primary-content gap-1.5 shadow-sm transition-all"
              @click.stop="storyBookStore.openMilestoneDetail(milestone.id)"
            >
              <Icon icon="lucide:book-open" class="w-3.5 h-3.5" />
              <span>Open Book</span>
            </button>
          </div>
        </div>
      </div>
    </template>
  </Card3D>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import Card3D from './Card3D.vue';
import { useStoryStore } from '../stores/storyStore';
import { useStoryBookStore } from '../stores/storyBookStore';

defineProps({
  milestone: {
    type: Object,
    required: true
  }
});

const store = useStoryStore();
const storyBookStore = useStoryBookStore();

const formatCategory = (cat) => {
  switch (cat) {
    case 'origins': return 'Origins';
    case 'breakthroughs': return 'Breakthrough';
    case 'tech-odyssey': return 'Tech Odyssey';
    case 'current-era': return 'Current Era';
    case 'future-visions': return 'Future Vision';
    default: return cat;
  }
};

const categoryBadgeClass = (cat) => {
  switch (cat) {
    case 'origins': return 'badge-secondary text-secondary-content';
    case 'breakthroughs': return 'badge-accent text-accent-content';
    case 'tech-odyssey': return 'badge-info text-info-content';
    case 'current-era': return 'badge-primary text-primary-content';
    case 'future-visions': return 'badge-success text-success-content';
    default: return 'badge-neutral';
  }
};
</script>
