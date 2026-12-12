<template>
  <div class="py-6 max-w-4xl mx-auto">
    <ul class="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
      <li v-for="(milestone, index) in store.filteredMilestones" :key="milestone.id">
        <!-- Connecting Line -->
        <hr v-if="index > 0" class="bg-primary/40" />

        <!-- Timeline Icon Node with 3D Pop -->
        <div class="timeline-middle">
          <div
            class="w-10 h-10 rounded-full bg-base-100 border-2 border-primary text-primary flex items-center justify-center shadow-lg hover:scale-125 hover:bg-primary hover:text-primary-content transition-all cursor-pointer"
            @click="storyBookStore.openMilestoneDetail(milestone.id)"
            :title="'Open ' + milestone.title + ' in Book'"
          >
            <Icon :icon="milestone.icon" class="w-5 h-5" />
          </div>
        </div>

        <!-- Alternating Content Side -->
        <div
          :class="[
            index % 2 === 0 ? 'timeline-start md:text-end mb-10' : 'timeline-end mb-10',
            'w-full max-w-md'
          ]"
        >
          <time class="font-mono italic text-xs text-base-content/60">{{ milestone.date }}</time>
          
          <!-- Embedded 3D Card for Timeline Item -->
          <div class="mt-2">
            <Card3D :intensity-scale="0.8">
              <template #default="{ isHovered }">
                <div
                  class="card bg-base-100 border border-base-300 hover:border-primary/50 shadow-md hover:shadow-xl p-5 rounded-2xl transition-all cursor-pointer"
                  @click="storyBookStore.openMilestoneDetail(milestone.id)"
                >
                  <div
                    class="space-y-1.5 transition-transform duration-300"
                    :style="{ transform: isHovered ? 'translateZ(25px)' : 'translateZ(0px)' }"
                  >
                    <div class="flex items-center gap-2" :class="index % 2 === 0 ? 'md:justify-end' : 'justify-start'">
                      <span class="badge badge-sm badge-outline text-xs">Chapter {{ milestone.romanNumeral || (index + 1) }}</span>
                      <span class="badge badge-sm badge-primary badge-outline text-xs">{{ milestone.category }}</span>
                    </div>

                    <h4 class="text-lg font-bold text-base-content hover:text-primary transition-colors">
                      {{ milestone.title }}
                    </h4>
                    
                    <p class="text-xs text-base-content/60 italic font-medium">
                      "{{ milestone.subtitle }}"
                    </p>

                    <p class="text-sm text-base-content/80 line-clamp-2 pt-1 leading-relaxed">
                      {{ milestone.summary }}
                    </p>
                  </div>

                  <!-- Footer row with reaction and read in book link -->
                  <div
                    class="mt-4 pt-3 border-t border-base-200 flex items-center justify-between transition-transform duration-300"
                    :style="{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }"
                  >
                    <!-- <button
                      type="button"
                      class="btn btn-xs btn-ghost gap-1 text-error"
                      @click.stop="store.addReaction(milestone.id)"
                    >
                      <Icon icon="lucide:heart" class="w-3.5 h-3.5 fill-error/20" />
                      <span>{{ milestone.reactions }}</span>
                    </button> -->

                    <span class="text-xs text-primary font-semibold flex items-center gap-1">
                      <Icon icon="lucide:book-open" class="w-3.5 h-3.5" />
                      Open Book
                      <Icon icon="lucide:chevron-right" class="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </template>
            </Card3D>
          </div>
        </div>

        <hr v-if="index < store.filteredMilestones.length - 1" class="bg-primary/40" />
      </li>
    </ul>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import Card3D from './Card3D.vue';
import { useStoryStore } from '../stores/storyStore';
import { useStoryBookStore } from '../stores/storyBookStore';

const store = useStoryStore();
const storyBookStore = useStoryBookStore();
</script>
