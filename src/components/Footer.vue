<template>
  <footer
    class="border-t border-base-content/10 bg-base-200/60 text-base-content"
  >
    <div
      class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:px-8"
    >
      <aside class="max-w-sm space-y-4">
        <div class="flex items-center gap-2.5">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-content shadow-md shadow-primary/20"
          >
            <Icon icon="lucide:terminal" class="h-4 w-4" />
          </div>
          <span class="font-serif text-lg font-bold">Fery Perdana</span>
        </div>
        <p class="text-sm leading-relaxed text-base-content/65">
          IT generalist helping teams build dependable infrastructure,
          thoughtful digital tools, and systems that keep work moving.
        </p>
        <div
          class="flex items-center gap-2 pt-2 text-xs font-medium text-base-content/55"
        >
          <span class="h-2 w-2 rounded-full bg-success"></span>
          Open to meaningful work
        </div>
      </aside>

      <nav class="gap-3">
        <header
          class="footer-title text-[11px] font-bold uppercase tracking-[0.18em] text-base-content/45"
        >
          Explore
        </header>
        <router-link to="/" class="link link-hover text-sm"
          >Selected work</router-link
        >
        <router-link to="/timeline" class="link link-hover text-sm"
          >Experience</router-link
        >
        <router-link to="/about" class="link link-hover text-sm"
          >About me</router-link
        >
      </nav>

      <nav class="gap-3">
        <header
          class="footer-title text-[11px] font-bold uppercase tracking-[0.18em] text-base-content/45"
        >
          Connect
        </header>
        <a
          v-for="social in store.profile.socials"
          :key="social.platform"
          :href="social.url"
          target="_blank"
          rel="noreferrer"
          class="link link-hover flex items-center gap-2 text-sm"
        >
          <Icon :icon="social.icon" class="w-3.5 h-3.5 text-primary" />
          {{ social.platform }}
        </a>
      </nav>

      <!-- <nav class="gap-3">
        <header
          class="footer-title text-[11px] font-bold uppercase tracking-[0.18em] text-base-content/45"
        >
          Portfolio tools
        </header>
        <button
          class="btn btn-xs btn-outline btn-primary gap-1"
          @click="store.isAddModalOpen = true"
        >
          <Icon icon="lucide:plus" class="w-3.5 h-3.5" />
          Add a chapter
        </button>
        <button
          class="btn btn-xs btn-ghost text-base-content/60 hover:text-base-content mt-1"
          @click="store.resetDefaultStories"
          title="Restores original chapter data"
        >
          <Icon icon="lucide:rotate-ccw" class="w-3.5 h-3.5" />
          Reset sample content
        </button>
        <div class="text-[11px] text-base-content/50 mt-1">
          Total reader marks:
          <span class="font-bold text-primary">{{ store.totalReactions }}</span>
        </div>
      </nav> -->
    </div>
    <div class="border-t border-base-content/10">
      <div
        class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-base-content/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
      >
        <span
          >© {{ new Date().getFullYear() }} Fery Perdana. Built with care.</span
        >
        <span>Samarinda, Indonesia · IT infrastructure & web development</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { useStoryStore } from "../stores/storyStore";

const store = useStoryStore();
</script>
