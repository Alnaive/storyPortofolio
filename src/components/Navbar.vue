<template>
  <header
    class="sticky top-0 z-40 border-b border-base-content/10 bg-base-100/80 backdrop-blur-xl transition-colors"
  >
    <!-- Full-width Navbar Container -->
    <div class="navbar min-h-[4.5rem] w-full px-4 sm:px-8 lg:px-12">
      <!-- Navbar Start: Logo & Mobile Dropdown -->
      <div class="navbar-start gap-2">
        <!-- Mobile Dropdown -->
        <div class="dropdown lg:hidden">
          <label
            tabindex="0"
            class="btn btn-ghost btn-circle btn-sm"
            aria-label="Open Mobile Menu"
          >
            <Icon icon="lucide:menu" class="h-5 w-5" />
          </label>
          <ul
            tabindex="0"
            class="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-2xl bg-base-100 rounded-2xl w-60 border border-base-300 space-y-1"
          >
            <li class="menu-title text-[10px] uppercase font-bold tracking-[0.18em] text-base-content/50 px-2 py-1">
              Explore
            </li>
            <li>
              <router-link
                to="/"
                active-class="bg-primary/10 text-primary font-bold"
                class="rounded-xl px-3 py-2"
              >
                <Icon icon="lucide:layout-grid" class="w-4 h-4" />
                Work
              </router-link>
            </li>
            <li>
              <router-link
                to="/project"
                active-class="bg-primary/10 text-primary font-bold"
                class="rounded-xl px-3 py-2"
              >
                <Icon icon="lucide:folder-kanban" class="w-4 h-4" />
                Projects
              </router-link>
            </li>
            <li>
              <router-link
                to="/timeline"
                active-class="bg-primary/10 text-primary font-bold"
                class="rounded-xl px-3 py-2"
              >
                <Icon icon="lucide:git-commit" class="w-4 h-4" />
                Experience
              </router-link>
            </li>
            <li>
              <router-link
                to="/cv"
                active-class="bg-primary/10 text-primary font-bold"
                class="rounded-xl px-3 py-2"
              >
                <Icon icon="lucide:file-text" class="w-4 h-4" />
                Curriculum Vitae
              </router-link>
            </li>
            <li>
              <router-link
                to="/about"
                active-class="bg-primary/10 text-primary font-bold"
                class="rounded-xl px-3 py-2"
              >
                <Icon icon="lucide:user" class="w-4 h-4" />
                About Me
              </router-link>
            </li>
          </ul>
        </div>

        <!-- App Brand Logo & Title -->
        <router-link
          to="/"
          class="group flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-base-200/60"
        >
          <div
            class="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-content shadow-md shadow-primary/20 transition-transform group-hover:-rotate-3 group-hover:scale-105"
          >
            <Icon icon="lucide:terminal" class="h-5 w-5" />
          </div>
          <div class="flex flex-col">
            <span class="font-serif text-base font-extrabold leading-tight text-base-content">
              Fery Perdana
            </span>
            <span class="font-mono text-[10px] uppercase tracking-[0.18em] text-base-content/60">
              IT Generalist
            </span>
          </div>
        </router-link>
      </div>

      <!-- Navbar Center: Desktop Navigation -->
      <div class="navbar-center hidden lg:flex">
        <ul class="menu menu-horizontal px-1 gap-1 text-sm font-medium">
          <li>
            <router-link
              to="/"
              class="rounded-xl px-3.5 py-2 transition-all hover:text-primary"
              active-class="bg-primary/10 text-primary font-bold"
            >
              <Icon icon="lucide:layout-grid" class="w-4 h-4" />
              Work
            </router-link>
          </li>
          <li>
            <router-link
              to="/project"
              class="rounded-xl px-3.5 py-2 transition-all hover:text-primary"
              active-class="bg-primary/10 text-primary font-bold"
            >
              <Icon icon="lucide:folder-kanban" class="w-4 h-4" />
              Projects
            </router-link>
          </li>
          <li>
            <router-link
              to="/timeline"
              class="rounded-xl px-3.5 py-2 transition-all hover:text-primary"
              active-class="bg-primary/10 text-primary font-bold"
            >
              <Icon icon="lucide:git-commit" class="w-4 h-4" />
              Experience
            </router-link>
          </li>
          <li>
            <router-link
              to="/cv"
              class="rounded-xl px-3.5 py-2 transition-all hover:text-primary"
              active-class="bg-primary/10 text-primary font-bold"
            >
              <Icon icon="lucide:file-text" class="w-4 h-4" />
              CV
            </router-link>
          </li>
          <li>
            <router-link
              to="/about"
              class="rounded-xl px-3.5 py-2 transition-all hover:text-primary"
              active-class="bg-primary/10 text-primary font-bold"
            >
              <Icon icon="lucide:user" class="w-4 h-4" />
              About
            </router-link>
          </li>
        </ul>
      </div>

      <!-- Navbar End: Controls Dropdowns -->
      <div class="navbar-end gap-1.5 sm:gap-2">
        <!-- 3D Physics Controls Dropdown -->
        <div class="dropdown dropdown-end">
          <label
            tabindex="0"
            class="btn btn-ghost btn-circle btn-sm"
            title="3D Settings"
            aria-label="3D Card Settings"
          >
            <div class="indicator">
              <Icon icon="lucide:box" class="w-5 h-5 text-primary" />
              <span class="badge badge-xs badge-primary indicator-item text-[9px] font-bold">3D</span>
            </div>
          </label>
          <div
            tabindex="0"
            class="dropdown-content z-[1] menu p-4 shadow-2xl bg-base-100 rounded-2xl w-72 max-w-[calc(100vw-2rem)] border border-base-300 mt-3 space-y-3"
          >
            <div class="flex items-center justify-between pb-2 border-b border-base-200">
              <div class="font-bold text-xs flex items-center gap-1.5 text-base-content">
                <Icon icon="lucide:sliders" class="w-4 h-4 text-primary" />
                3D Physics Settings
              </div>
              <span class="badge badge-xs badge-outline uppercase text-[9px] font-mono">Active</span>
            </div>

            <!-- Tilt Intensity Selector -->
            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-base-content/70">Tilt Angle Intensity</label>
              <div class="join w-full grid grid-cols-3">
                <button
                  class="btn btn-xs join-item"
                  :class="store.tiltIntensity === 'subtle' ? 'btn-primary' : 'btn-ghost bg-base-200/50'"
                  @click="store.tiltIntensity = 'subtle'"
                >
                  Subtle
                </button>
                <button
                  class="btn btn-xs join-item"
                  :class="store.tiltIntensity === 'balanced' ? 'btn-primary' : 'btn-ghost bg-base-200/50'"
                  @click="store.tiltIntensity = 'balanced'"
                >
                  Balanced
                </button>
                <button
                  class="btn btn-xs join-item"
                  :class="store.tiltIntensity === 'dramatic' ? 'btn-primary' : 'btn-ghost bg-base-200/50'"
                  @click="store.tiltIntensity = 'dramatic'"
                >
                  Vivid
                </button>
              </div>
            </div>

            <!-- Holographic Glare Toggle -->
            <div class="form-control">
              <label class="label cursor-pointer py-1">
                <span class="label-text text-xs font-medium flex items-center gap-1.5">
                  <Icon icon="lucide:sun-medium" class="w-3.5 h-3.5 text-warning" />
                  Hologram Glare
                </span>
                <input
                  type="checkbox"
                  class="toggle toggle-primary toggle-sm"
                  v-model="store.enableGlare"
                />
              </label>
            </div>

            <!-- Tactile Sound Effect Toggle -->
            <div class="form-control">
              <label class="label cursor-pointer py-1">
                <span class="label-text text-xs font-medium flex items-center gap-1.5">
                  <Icon icon="lucide:volume-2" class="w-3.5 h-3.5 text-secondary" />
                  Page Flip Audio
                </span>
                <input
                  type="checkbox"
                  class="toggle toggle-secondary toggle-sm"
                  v-model="store.enableSoundEffects"
                  @change="store.playTactileSound('pop')"
                />
              </label>
            </div>
          </div>
        </div>

        <!-- DaisyUI Theme Selector Dropdown -->
        <div class="dropdown dropdown-end">
          <label
            tabindex="0"
            class="btn btn-ghost btn-circle btn-sm"
            title="Change theme"
            aria-label="Change theme"
          >
            <Icon icon="lucide:palette" class="w-5 h-5 text-base-content/80" />
          </label>
          <ul
            tabindex="0"
            class="dropdown-content z-[1] menu p-2 shadow-2xl bg-base-100 rounded-2xl w-60 max-w-[calc(100vw-2rem)] border border-base-300 mt-3 max-h-96 overflow-y-auto space-y-0.5"
          >
            <li class="menu-title text-[10px] uppercase font-bold tracking-[0.18em] px-3 py-2 text-base-content/50">
              Select Theme ({{ DAISY_THEMES.length }})
            </li>
            <li v-for="theme in DAISY_THEMES" :key="theme.id">
              <button
                class="flex items-center justify-between text-xs py-2 px-3 rounded-xl transition-colors"
                :class="store.currentTheme === theme.id ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-base-200'"
                @click="store.setTheme(theme.id)"
              >
                <span class="flex items-center gap-2">
                  <Icon :icon="theme.icon" class="w-4 h-4" />
                  {{ theme.name }}
                </span>
                <span
                  class="w-2.5 h-2.5 rounded-full ring-1 ring-base-content/10"
                  :class="theme.isDark ? 'bg-indigo-500' : 'bg-amber-400'"
                />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { useStoryStore, DAISY_THEMES } from "../stores/storyStore";

const store = useStoryStore();
</script>