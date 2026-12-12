<template>
  <div class="dropdown dropdown-end">
    <button
      type="button"
      class="neu-btn min-h-10 px-3.5 py-2 inline-flex items-center gap-2 text-xs font-extrabold text-base-content hover:text-primary cursor-pointer"
      title="Switch Theme"
      aria-label="Switch Theme"
    >
      <Icon icon="lucide:palette" class="w-4 h-4 text-primary shrink-0" />
        <span class="hidden md:inline capitalize whitespace-nowrap">{{ themeStore.currentTheme }}</span>
      <Icon icon="lucide:chevron-down" class="w-3.5 h-3.5 opacity-60 hidden sm:inline-block shrink-0" />
    </button>

    <ul
      tabindex="0"
      class="dropdown-content z-[100] mt-2.5 p-2 neu-pressed w-56 max-h-96 overflow-y-auto space-y-1 text-base-content"
    >
      <li v-for="theme in themeStore.themes" :key="theme">
        <button
          type="button"
          @click="themeStore.setTheme(theme)"
          class="w-full px-3 py-2 rounded-xl text-left flex items-center justify-between gap-2 text-xs font-bold capitalize cursor-pointer transition-all"
          :class="
            themeStore.currentTheme === theme
              ? 'neu-btn-active text-primary'
              : 'text-base-content/80 hover:text-base-content hover:bg-base-content/5'
          "
          :data-theme="theme"
        >
          <span class="truncate">{{ theme }}</span>
          <div class="flex shrink-0 items-center gap-1 bg-base-100/80 px-1.5 py-1 rounded-full">
            <span class="w-2 h-2 rounded-full bg-primary"></span>
            <span class="w-2 h-2 rounded-full bg-secondary"></span>
            <span class="w-2 h-2 rounded-full bg-accent"></span>
            <span class="w-2 h-2 rounded-full bg-neutral"></span>
          </div>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue'
import { useThemeStore } from '../stores/themeStore'

const themeStore = useThemeStore()
</script>