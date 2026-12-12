<template>
  <footer class="border-t border-base-content/10 bg-base-200/60 text-base-content">
    <!-- Main Footer Grid -->
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
      
      <!-- Column 1: Brand & Bio -->
      <aside class="max-w-sm space-y-4">
        <div class="flex items-center gap-2.5">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-content shadow-md shadow-primary/20">
            <Icon icon="lucide:terminal" class="h-4 w-4" />
          </div>
          <span class="font-serif text-lg font-bold tracking-tight">Fery Perdana</span>
        </div>
        <p class="text-sm leading-relaxed text-base-content/70">
          IT Generalist building dependable infrastructure, modern Web applications, and efficient systems designed to keep operations running smoothly.
        </p>
        <div class="flex items-center gap-2 pt-1 text-xs font-medium text-base-content/70">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          Available for new opportunities
        </div>
      </aside>

      <!-- Column 2: Navigation -->
      <nav class="flex flex-col gap-3">
        <header class="footer-title text-[11px] font-bold uppercase tracking-[0.18em] text-base-content/45 mb-1">
          Explore
        </header>
        <router-link to="/" class="link link-hover text-sm text-base-content/80 hover:text-primary transition-colors">
          Selected Work
        </router-link>
        <router-link to="/timeline" class="link link-hover text-sm text-base-content/80 hover:text-primary transition-colors">
          Experience & History
        </router-link>
        <router-link to="/about" class="link link-hover text-sm text-base-content/80 hover:text-primary transition-colors">
          About Me
        </router-link>
      </nav>

      <!-- Column 3: Social & Contact -->
      <nav class="flex flex-col gap-3">
        <header class="footer-title text-[11px] font-bold uppercase tracking-[0.18em] text-base-content/45 mb-1">
          Connect
        </header>
        <a
          v-for="social in profileStore.profile.socials"
          :key="social.platform"
          :href="social.url"
          target="_blank"
          rel="noreferrer"
          class="link link-hover flex items-center gap-2 text-sm text-base-content/80 hover:text-primary transition-colors group"
        >
          <Icon :icon="social.icon" class="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors" />
          {{ social.platform }}
        </a>
      </nav>
    </div>

    <!-- Bottom Copyright Bar -->
    <div class="border-t border-base-content/10">
      <div class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-base-content/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span>© {{ new Date().getFullYear() }} Fery Perdana. All rights reserved.</span>
        <span>Based in Samarinda, Indonesia · IT Infrastructure & Web Engineering</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { useProfileStore } from "../stores/profileStore";

const profileStore = useProfileStore();
</script>