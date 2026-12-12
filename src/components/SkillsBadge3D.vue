<template>
  <section id="skills" class="py-16 bg-base-200/40 border-b border-base-200">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
   <div class="text-center max-w-2xl mx-auto mb-12 space-y-3">
  <div class="inline-flex items-center gap-1.5 badge badge-primary badge-outline text-xs font-semibold px-3 py-1 uppercase tracking-wider">
    <Icon icon="lucide:sparkles" class="w-3.5 h-3.5" />
    Technical Capabilities
  </div>
  <h2 class="text-3xl sm:text-4xl font-black tracking-tight text-base-content font-serif">
    Engineering Behind the Deliverables
  </h2>
  <p class="text-base text-base-content/70">
    Built on a foundation of modern architecture, performant design patterns, and continuous technical refinement. Hover over each card to explore specific competencies.
  </p>
</div>

      <!-- 3D Skills Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="skill in skillsStore.skills"
          :key="skill.name"
          class="h-full"
        >
          <Card3D :intensity-scale="0.85" :allow-scale="true">
            <template #default="{ isHovered }">
              <div class="card bg-base-100 border border-base-300 hover:border-primary/50 shadow-md hover:shadow-xl p-6 rounded-2xl h-full flex flex-col justify-between transition-all duration-300 group">
                <!-- Top Header: Icon & Category -->
                <div
                  class="flex items-start justify-between mb-6 transition-transform duration-300"
                  :style="{ transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)' }"
                >
                  <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shadow-inner group-hover:bg-primary group-hover:text-primary-content transition-colors duration-300">
                    <Icon :icon="skill.icon" class="w-6 h-6" />
                  </div>
                  <span class="badge badge-sm badge-ghost text-[11px] font-medium tracking-wide uppercase px-2.5 py-1">
                    {{ skill.category }}
                  </span>
                </div>

                <!-- Skill Name & Meta -->
                <div
                  class="space-y-3 my-auto transition-transform duration-300"
                  :style="{ transform: isHovered ? 'translateZ(25px)' : 'translateZ(0px)' }"
                >
                  <h3 class="font-bold text-lg text-base-content tracking-tight group-hover:text-primary transition-colors">
                    {{ skill.name }}
                  </h3>
                  
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-base-200 text-xs font-mono font-medium text-base-content/80">
                      <Icon icon="lucide:clock" class="w-3 h-3 text-primary" />
                      {{ skill.experience }}
                    </span>
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold">
                      <Icon icon="lucide:zap" class="w-3 h-3" />
                      Core Tool
                    </span>
                  </div>
                </div>

                <!-- Footer Feature -->
                <div
                  class="mt-6 pt-4 border-t border-base-200 flex items-center justify-between text-xs text-base-content/60 transition-transform duration-300"
                  :style="{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }"
                >
                  <span class="flex items-center gap-1.5 text-xs text-base-content/70">
                    <Icon icon="lucide:check-circle-2" class="w-4 h-4 text-success" />
                    Production Proven
                  </span>
                  <Icon icon="lucide:arrow-up-right" class="w-4 h-4 text-base-content/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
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
import { useSkillsStore } from '../stores/skillsStore';

const skillsStore = useSkillsStore();
</script>