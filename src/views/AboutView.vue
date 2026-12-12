<template>
  <div class="py-12 md:py-20 container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-16">
    <!-- Biography Header -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-4 flex justify-center">
        <div class="avatar">
          <div class="w-48 h-48 rounded-3xl ring-4 ring-primary ring-offset-base-100 ring-offset-4 shadow-2xl overflow-hidden">
            <img :src="profileStore.profile.avatarUrl" :alt="profileStore.profile.name" class="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div class="lg:col-span-8 space-y-4">
        <div class="badge badge-secondary text-xs uppercase font-mono tracking-wider font-bold">Biography & Philosophy</div>
        <h1 class="text-4xl sm:text-5xl font-extrabold font-serif tracking-tight text-base-content">
          About {{ profileStore.profile.name }}
        </h1>
        <p class="text-lg font-medium text-primary">
          {{ profileStore.profile.title }}
        </p>
        <p class="text-base text-base-content/80 leading-relaxed">
          {{ profileStore.profile.tagline }}
        </p>
        <p class="text-sm sm:text-base text-base-content/75 leading-relaxed bg-base-200/50 p-5 rounded-2xl border border-base-300">
          {{ profileStore.profile.bio }}
        </p>

        <!-- Social Badges -->
        <!-- <div class="flex flex-wrap gap-2 pt-2">
          <a
            v-for="social in profileStore.profile.socials"
            :key="social.platform"
            :href="social.url"
            target="_blank"
            rel="noreferrer"
            class="btn btn-sm btn-outline gap-1.5"
          >
            <Icon :icon="social.icon" class="w-4 h-4" />
            {{ social.platform }}
          </a>
        </div> -->
      </div>
    </div>

    <!-- 3D Skills and Pillars -->
    <SkillsBadge3D />

    <!-- Return to Stories -->
    <div class="text-center pt-6">
      <router-link to="/" class="btn btn-primary btn-md gap-2 shadow-lg shadow-primary/20">
        <Icon icon="lucide:book-open" class="w-4 h-4" />
        Explore All Chapters in 3D
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import SkillsBadge3D from '../components/SkillsBadge3D.vue';
import { useProfileStore } from '../stores/profileStore';

const profileStore = useProfileStore();
</script>
