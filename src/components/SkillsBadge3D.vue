<template>
  <section id="skills" class="py-16 bg-base-200/40 border-b border-base-200">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <div class="inline-flex items-center gap-1.5 badge badge-primary badge-outline text-xs font-semibold px-3 py-1 uppercase tracking-wider">
          <Icon icon="lucide:sparkles" class="w-3.5 h-3.5" />
          Technical & Craft Pillars
        </div>
        <h2 class="text-3xl sm:text-4xl font-black tracking-tight text-base-content font-serif">
          The Craft Behind The Stories
        </h2>
        <p class="text-base text-base-content/70">
          Every chapter was built on countless hours refining tools, spatial mathematics, and reactive architectural patterns. Hover each card to inspect the dimensional depth.
        </p>
      </div>

      <!-- 3D Skills Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="skill in store.skills"
          :key="skill.name"
          class="h-full"
        >
          <Card3D :intensity-scale="0.85" :allow-scale="true">
            <template #default="{ isHovered }">
              <div class="card bg-base-100 border border-base-300 hover:border-primary/50 shadow-md hover:shadow-xl p-5 rounded-2xl h-full flex flex-col justify-between transition-colors">
                <!-- Top Row: Icon & Category -->
                <div
                  class="flex items-center justify-between mb-4 transition-transform duration-300"
                  :style="{ transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)' }"
                >
                  <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shadow-inner">
                    <Icon :icon="skill.icon" class="w-6 h-6" />
                  </div>
                  <div class="flex flex-col items-end">
                    <span class="badge badge-sm badge-ghost text-xs">{{ skill.category }}</span>
                    <span class="text-[11px] text-base-content/50 font-mono mt-0.5">{{ skill.experience }}</span>
                  </div>
                </div>

                <!-- Skill Name & Details -->
                <div
                  class="space-y-2 transition-transform duration-300"
                  :style="{ transform: isHovered ? 'translateZ(25px)' : 'translateZ(0px)' }"
                >
                  <div class="flex items-center justify-between">
                    <h3 class="font-bold text-base text-base-content">{{ skill.name }}</h3>
                    <span class="font-mono text-xs font-bold text-primary">{{ skill.level }}%</span>
                  </div>

                  <!-- DaisyUI Progress Bar -->
                  <progress
                    class="progress progress-primary w-full h-2.5 shadow-inner"
                    :value="skill.level"
                    max="100"
                  />
                </div>

                <!-- Footer Depth Feature -->
                <div
                  class="mt-4 pt-3 border-t border-base-200 flex items-center justify-between text-xs text-base-content/60 transition-transform duration-300"
                  :style="{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }"
                >
                  <span class="flex items-center gap-1 text-[11px]">
                    <Icon icon="lucide:check-circle-2" class="w-3.5 h-3.5 text-success" />
                    Production Proven
                  </span>
                  <span class="text-[10px] uppercase font-mono tracking-wider font-semibold text-primary">Mastered</span>
                </div>
              </div>
            </template>
          </Card3D>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import Card3D from './Card3D.vue';
import { useStoryStore } from '../stores/storyStore';

const store = useStoryStore();
</script>
