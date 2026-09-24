<template>
  <section id="hero" class="relative py-12 md:py-20 overflow-hidden border-b border-base-200">
    <!-- Ambient Background Accent Glows -->
    <div class="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
    <div class="absolute top-1/2 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

    <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Left: Personal Story Introduction & Narrative -->
        <div class="lg:col-span-7 space-y-6">
          <!-- Status Badge -->
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-base-200 border border-base-300 text-xs font-medium">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
            </span>
            <span class="text-base-content/80">{{ store.profile.statusMessage }}</span>
          </div>

          <!-- Main Heading -->
          <div class="space-y-2">
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-base-content font-serif leading-none">
              The Journey of <span class="text-primary underline decoration-primary/30 decoration-wavy decoration-2">{{ store.profile.name }}</span>
            </h1>
            <p class="text-lg sm:text-xl font-medium text-secondary">
              {{ store.profile.title }}
            </p>
          </div>

          <!-- Bio & Story Philosophy -->
          <p class="text-base-content/75 text-base sm:text-lg leading-relaxed max-w-2xl">
            {{ store.profile.tagline }}
          </p>

          <p class="text-sm sm:text-base text-base-content/70 leading-relaxed max-w-2xl bg-base-200/40 p-4 rounded-xl border border-base-300/60">
            <Icon icon="lucide:quote" class="w-4 h-4 inline-block mr-1 text-primary/70 -mt-1" />
            {{ store.profile.bio }}
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button
              class="btn btn-primary shadow-lg shadow-primary/20 gap-2 hover:scale-[1.02] active:scale-95 transition-transform"
              @click="scrollToStories"
            >
              <Icon icon="lucide:book-open" class="w-4 h-4" />
              Open Story Chronicle
            </button>

            <router-link
              to="/timeline"
              class="btn btn-outline gap-2 hover:scale-[1.02] active:scale-95 transition-transform"
            >
              <Icon icon="lucide:git-commit" class="w-4 h-4" />
              Timeline View
            </router-link>

            <!-- Social Links Icons with DaisyUI tooltips -->
            <div class="flex items-center gap-1.5 ml-2">
              <a
                v-for="social in store.profile.socials"
                :key="social.platform"
                :href="social.url"
                target="_blank"
                rel="noreferrer"
                class="btn btn-ghost btn-circle btn-sm hover:text-primary transition-colors"
                :title="social.platform"
              >
                <Icon :icon="social.icon" class="w-4 h-4" />
              </a>
            </div>
          </div>

          <!-- Stats Grid -->
          <div class="pt-6">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div
                v-for="stat in store.profile.lifeStats"
                :key="stat.label"
                class="bg-base-200/50 backdrop-blur-sm border border-base-300 rounded-2xl p-3.5 transition-all hover:border-primary/40 hover:bg-base-200"
              >
                <div class="flex items-center justify-between text-base-content/60 text-xs mb-1">
                  <span>{{ stat.label }}</span>
                  <Icon :icon="stat.icon" class="w-3.5 h-3.5 text-primary" />
                </div>
                <div class="text-2xl font-black text-primary font-mono tracking-tight">{{ stat.value }}</div>
                <div class="text-[11px] text-base-content/60 mt-0.5">{{ stat.sublabel }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Professional profile card -->
        <div class="lg:col-span-5 flex justify-center">
          <div class="w-full max-w-sm">
            <div class="text-center text-xs text-base-content/60 mb-2 flex items-center justify-center gap-1.5">
              <Icon icon="lucide:briefcase-business" class="w-3.5 h-3.5 text-primary" />
              <span>Professional profile</span>
            </div>

            <Card3D :intensity-scale="0.8">
              <template #default="{ isHovered }">
                <div class="card bg-base-100 border border-base-300 shadow-xl overflow-hidden rounded-3xl relative p-6 backdrop-blur-xl">
                  <!-- Profile header -->
                  <div class="flex items-center justify-between pb-4 border-b border-base-200">
                    <div class="flex items-center gap-2 text-xs font-semibold text-base-content/60 uppercase tracking-widest">
                      <span class="w-2 h-2 rounded-full bg-success" />
                      <span>Available for work</span>
                    </div>
                    <Icon icon="lucide:arrow-up-right" class="w-4 h-4 text-base-content/40" />
                  </div>

                  <!-- Profile identity -->
                  <div
                    class="py-6 flex items-center gap-4 transition-transform duration-300"
                    :style="{ transform: isHovered ? 'translateZ(18px)' : 'translateZ(0px)' }"
                  >
                    <div class="avatar relative shrink-0">
                      <div class="w-20 h-20 rounded-2xl ring-1 ring-base-300 ring-offset-base-100 ring-offset-2 shadow-lg overflow-hidden">
                        <img
                          :src="store.profile.avatarUrl"
                          :alt="store.profile.name"
                          class="w-full h-full object-cover"
                        />
                      </div>
                      <div class="absolute -bottom-1 -right-1 bg-success text-success-content p-1 rounded-full shadow-lg">
                        <Icon icon="lucide:check" class="w-3 h-3 font-bold" />
                      </div>
                    </div>

                    <div>
                      <h2 class="text-xl font-black tracking-tight text-base-content">
                        {{ store.profile.name }}
                      </h2>
                      <p class="text-xs font-semibold text-primary uppercase tracking-widest mt-1">
                        {{ store.profile.title }}
                      </p>
                      <p class="text-xs text-base-content/60 mt-2 flex items-center gap-1">
                        <Icon icon="lucide:map-pin" class="w-3 h-3 text-secondary" />
                        {{ store.profile.location }}
                      </p>
                    </div>
                  </div>

                  <!-- Professional focus areas -->
                  <div
                    class="bg-base-200/60 rounded-2xl p-4 border border-base-300 transition-transform duration-300"
                    :style="{ transform: isHovered ? 'translateZ(12px)' : 'translateZ(0px)' }"
                  >
                    <p class="text-xs font-semibold text-base-content/60 uppercase tracking-widest mb-3">
                      Areas of focus
                    </p>
                    <div class="flex flex-wrap gap-2">
                      <span v-for="focus in ['IT Infrastructure', 'Web Development', 'Project Delivery']" :key="focus" class="badge badge-outline badge-sm">
                        {{ focus }}
                      </span>
                    </div>
                  </div>

                  <!-- Card footer -->
                  <div
                    class="mt-4 pt-3 border-t border-base-200 flex items-center justify-between transition-transform duration-300"
                    :style="{ transform: isHovered ? 'translateZ(14px)' : 'translateZ(0px)' }"
                  >
                    <span class="text-xs text-base-content/60 flex items-center gap-1.5">
                      <Icon icon="lucide:layers-3" class="w-3.5 h-3.5 text-primary" />
                      {{ store.milestones.length }} career milestones
                    </span>

                    <button
                      class="btn btn-xs btn-ghost gap-1 text-primary hover:underline"
                      @click="scrollToStories"
                    >
                      <span>View experience</span>
                      <Icon icon="lucide:chevron-right" class="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </template>
            </Card3D>
          </div>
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

const scrollToStories = () => {
  const el = document.getElementById('stories');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>
