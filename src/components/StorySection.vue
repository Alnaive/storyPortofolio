<template>
  <section id="stories" class="py-12 md:py-24">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Title & Narrative Lead -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-10 gap-5">
        <div class="space-y-2.5 max-w-2xl">
          <div class="inline-flex items-center gap-1.5 badge badge-secondary badge-outline text-xs font-semibold px-3 py-1 uppercase tracking-wider">
            <Icon icon="lucide:book-marked" class="w-3.5 h-3.5" />
Background & History
          </div>
          <h2 class="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-base-content font-serif">
Professional Journey
          </h2>
          <p class="text-sm sm:text-base text-base-content/75">
Explore key positions, project achievements, and educational qualifications. Click on any item for full contextual details.          </p>
        </div>

        <!-- View Mode Switcher -->
        <div class="flex items-center gap-2 self-start md:self-auto">
          <span class="text-xs text-base-content/60 font-medium hidden sm:inline">Presentation:</span>
          <div class="join bg-base-200 p-1 rounded-2xl border border-base-300">
            <button
              class="btn btn-xs sm:btn-sm join-item rounded-xl gap-1.5"
              :class="{ 'btn-primary text-primary-content': store.viewMode === '3d-grid', 'btn-ghost': store.viewMode !== '3d-grid' }"
              @click="store.viewMode = '3d-grid'"
              title="3D Card Matrix"
            >
              <Icon icon="lucide:layout-grid" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>3D Cards</span>
            </button>
            <button
              class="btn btn-xs sm:btn-sm join-item rounded-xl gap-1.5"
              :class="{ 'btn-primary text-primary-content': store.viewMode === 'timeline', 'btn-ghost': store.viewMode !== 'timeline' }"
              @click="store.viewMode = 'timeline'"
              title="Journey Timeline"
            >
              <Icon icon="lucide:git-commit" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Timeline</span>
            </button>
            <button
              class="btn btn-xs sm:btn-sm join-item rounded-xl gap-1.5"
              :class="{ 'btn-primary text-primary-content': store.viewMode === 'reader', 'btn-ghost': store.viewMode !== 'reader' }"
              @click="store.viewMode = 'reader'"
              title="Manuscript Reader"
            >
              <Icon icon="lucide:book-open" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Reader</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Controls: Category Pills and Search Filter -->
      <div class="bg-base-200/50 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-base-300 mb-8 md:mb-10 space-y-3 sm:space-y-4">
        <div class="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4">
          <!-- Category Chips with mobile horizontal scroll -->
          <div class="flex overflow-x-auto no-scrollbar py-1 gap-1.5 sm:gap-2 items-center -mx-1 px-1 sm:mx-0 sm:px-0 sm:flex-wrap">
            <button
              class="btn btn-xs sm:btn-sm rounded-xl transition-all whitespace-nowrap flex-shrink-0"
              :class="store.activeCategory === 'all' ? 'btn-primary text-primary-content shadow-md' : 'btn-ghost hover:bg-base-300'"
              @click="store.activeCategory = 'all'"
            >
              All ({{ store.milestones.length }})
            </button>
            <button
              class="btn btn-xs sm:btn-sm rounded-xl transition-all whitespace-nowrap flex-shrink-0"
              :class="store.activeCategory === 'origins' ? 'btn-secondary text-secondary-content shadow-md' : 'btn-ghost hover:bg-base-300'"
              @click="store.activeCategory = 'origins'"
            >
              <Icon icon="lucide:flame" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Origins
            </button>
            <button
              class="btn btn-xs sm:btn-sm rounded-xl transition-all whitespace-nowrap flex-shrink-0"
              :class="store.activeCategory === 'breakthroughs' ? 'btn-accent text-accent-content shadow-md' : 'btn-ghost hover:bg-base-300'"
              @click="store.activeCategory = 'breakthroughs'"
            >
              <Icon icon="lucide:zap" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Breakthroughs
            </button>
            <button
              class="btn btn-xs sm:btn-sm rounded-xl transition-all whitespace-nowrap flex-shrink-0"
              :class="store.activeCategory === 'tech-odyssey' ? 'btn-info text-info-content shadow-md' : 'btn-ghost hover:bg-base-300'"
              @click="store.activeCategory = 'tech-odyssey'"
            >
              <Icon icon="lucide:cpu" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Tech Odyssey
            </button>
            <button
              class="btn btn-xs sm:btn-sm rounded-xl transition-all whitespace-nowrap flex-shrink-0"
              :class="store.activeCategory === 'current-era' ? 'btn-primary text-primary-content shadow-md' : 'btn-ghost hover:bg-base-300'"
              @click="store.activeCategory = 'current-era'"
            >
              <Icon icon="lucide:sparkles" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Current Era
            </button>
            <button
              class="btn btn-xs sm:btn-sm rounded-xl transition-all whitespace-nowrap flex-shrink-0"
              :class="store.activeCategory === 'future-visions' ? 'btn-success text-success-content shadow-md' : 'btn-ghost hover:bg-base-300'"
              @click="store.activeCategory = 'future-visions'"
            >
              <Icon icon="lucide:telescope" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Future Visions
            </button>
          </div>

          <!-- Search Input with Clear Button -->
          <div class="relative w-full lg:w-72">
            <Icon icon="lucide:search" class="w-4 h-4 text-base-content/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              v-model="store.searchQuery"
              type="text"
              placeholder="Search chapters, tags, years..."
              class="input input-sm input-bordered w-full pl-9 pr-8 rounded-xl bg-base-100 focus:outline-primary"
            />
            <button
              v-if="store.searchQuery"
              class="btn btn-ghost btn-circle btn-xs absolute right-1.5 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content"
              @click="store.searchQuery = ''"
            >
              <Icon icon="lucide:x" class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <!-- VIEW MODE 1: 3D GRID -->
      <div v-if="store.viewMode === '3d-grid'">
        <div
          v-if="store.filteredMilestones.length > 0"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          <div
            v-for="milestone in store.filteredMilestones"
            :key="milestone.id"
            class="h-full"
          >
            <StoryCard :milestone="milestone" />
          </div>
        </div>

        <!-- Empty State -->
        <div
          v-else
          class="text-center py-16 bg-base-200/50 rounded-3xl border border-dashed border-base-300 max-w-md mx-auto p-8 space-y-4"
        >
          <div class="w-14 h-14 mx-auto rounded-full bg-base-300 flex items-center justify-center text-base-content/60">
            <Icon icon="lucide:search-x" class="w-7 h-7" />
          </div>
          <h3 class="text-lg font-bold text-base-content">No Story Chapters Found</h3>
          <p class="text-sm text-base-content/70">
            We couldn't find any milestones matching "{{ store.searchQuery }}". Try broadening your search or reset your filters.
          </p>
          <button
            class="btn btn-primary btn-sm rounded-xl"
            @click="store.searchQuery = ''; store.activeCategory = 'all'"
          >
            Clear Filters
          </button>
        </div>
      </div>

      <!-- VIEW MODE 2: TIMELINE -->
      <div v-else-if="store.viewMode === 'timeline'">
        <TimelineView />
      </div>

      <!-- VIEW MODE 3: READER MODE -->
      <div v-else-if="store.viewMode === 'reader'" class="max-w-3xl mx-auto space-y-10">
        <article
          v-for="milestone in store.filteredMilestones"
          :key="milestone.id"
          class="bg-base-100 border border-base-300 rounded-3xl p-8 shadow-sm space-y-6 hover:shadow-lg transition-shadow cursor-pointer"
          @click="storyBookStore.openMilestoneDetail(milestone.id)"
        >
          <div class="flex items-center justify-between border-b border-base-200 pb-4">
            <div class="flex items-center gap-2">
              <span class="badge badge-primary font-bold">Chapter {{ milestone.romanNumeral || 'I' }}</span>
              <span class="badge badge-outline text-xs">{{ milestone.year }}</span>
              <span class="text-xs text-base-content/60">{{ milestone.date }}</span>
            </div>
            <button
              class="btn btn-xs btn-ghost gap-1 text-error"
              @click.stop="store.addReaction(milestone.id)"
            >
              <Icon icon="lucide:heart" class="w-3.5 h-3.5 fill-error/20" />
              <span>{{ milestone.reactions }}</span>
            </button>
          </div>

          <div class="space-y-2">
            <h3 class="text-2xl sm:text-3xl font-bold font-serif hover:text-primary transition-colors flex items-center justify-between">
              <span>{{ milestone.title }}</span>
              <span class="text-xs text-primary font-sans font-semibold flex items-center gap-1">
                Open in Book <Icon icon="lucide:book-open" class="w-3.5 h-3.5" />
              </span>
            </h3>
            <p class="text-sm text-secondary font-medium italic">"{{ milestone.subtitle }}"</p>
          </div>

          <div class="prose prose-base max-w-none text-base-content/85 leading-relaxed">
            <p class="whitespace-pre-line">{{ milestone.fullStory }}</p>
          </div>

          <div
            v-if="milestone.highlightQuote"
            class="p-4 rounded-2xl bg-base-200/80 border-l-4 border-primary text-sm italic font-serif"
          >
            "{{ milestone.highlightQuote }}"
          </div>

          <div class="flex flex-wrap gap-2 pt-2">
            <span v-for="tag in milestone.tags" :key="tag" class="badge badge-sm badge-ghost">
              #{{ tag }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import StoryCard from './StoryCard.vue';
import TimelineView from './TimelineView.vue';
import { useStoryStore } from '../stores/storyStore';
import { useStoryBookStore } from '../stores/storyBookStore';

const store = useStoryStore();
const storyBookStore = useStoryBookStore();
</script>
