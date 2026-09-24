<template>
  <div class="py-12 md:py-16 container mx-auto px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl mx-auto text-center mb-10 space-y-3">
      <div class="badge badge-primary badge-outline text-xs font-semibold px-3 py-1 uppercase tracking-wider gap-1">
        <Icon icon="lucide:git-commit" class="w-3.5 h-3.5" />
        Chronological Record
      </div>
      <h1 class="text-4xl font-extrabold font-serif tracking-tight text-base-content">
        The Full Odyssey Timeline
      </h1>
      <p class="text-base text-base-content/70">
        A step-by-step passage through every breakthrough and trial. Click any chapter node to open the leatherbound manuscript book.
      </p>

      <div class="pt-3 flex justify-center">
        <router-link to="/" class="btn btn-sm btn-ghost gap-1.5 text-primary">
          <Icon icon="lucide:arrow-left" class="w-4 h-4" />
          Back to 3D Cards Matrix
        </router-link>
      </div>
    </div>

    <!-- Timeline Component -->
    <TimelineView />
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import TimelineView from '../components/TimelineView.vue';
</script>
