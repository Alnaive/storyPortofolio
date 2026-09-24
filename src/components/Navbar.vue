<template>
  <header
    class="sticky top-0 z-40 border-b border-base-content/10 bg-base-100/90 backdrop-blur-xl transition-colors"
  >
    <div class="navbar mx-auto min-h-[4.5rem] max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="navbar-start gap-2">
        <!-- Mobile Dropdown -->
        <div class="dropdown lg:hidden">
          <label tabindex="0" class="btn btn-ghost btn-circle btn-sm">
            <Icon icon="lucide:menu" class="h-5 w-5" />
          </label>
          <ul
            tabindex="0"
            class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-2xl bg-base-200 rounded-box w-56 border border-base-300"
          >
            <li class="menu-title text-xs uppercase tracking-[0.18em]">
              Explore
            </li>
            <li>
              <router-link to="/">
                <Icon icon="lucide:home" class="w-4 h-4" />
                Selected work
              </router-link>
            </li>
            <li>
              <router-link to="/timeline">
                <Icon icon="lucide:git-commit" class="w-4 h-4" />
                Experience
              </router-link>
            </li>
            <li>
              <router-link to="/about">
                <Icon icon="lucide:user" class="w-4 h-4" />
                About me
              </router-link>
            </li>
            <div class="divider my-1"></div>
            <li>
              <button
                class="btn btn-primary btn-xs text-primary-content"
                @click="store.isAddModalOpen = true"
              >
                <Icon icon="lucide:plus" class="w-3.5 h-3.5" />
                Add a chapterdd</button
              >d
            </li>
          </ul>
        </div>

        <!-- App Logo / Name with Router Link -->
        <router-link
          to="/"
          class="group flex items-center gap-3 rounded-xl px-2 py-1 font-bold tracking-tight transition-colors hover:bg-base-200/60"
        >
          <div
            class="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-content shadow-lg shadow-primary/20 transition-transform group-hover:-rotate-3 group-hover:scale-105"
          >
            <Icon icon="lucide:terminal" class="h-5 w-5" />
          </div>
          <div class="flex flex-col">
            <span class="font-serif text-base font-extrabold leading-none"
              >Fery Perdana</span
            >
            <span
              class="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-base-content/55"
              >IT generalist</span
            >
          </div>
        </router-link>
      </div>

      <!-- Desktop Navigation Links using Router -->
      <div class="navbar-center hidden lg:flex">
        <ul class="menu menu-horizontal px-1 gap-1 text-sm font-medium">
          <li>
            <router-link
              to="/"
              class="rounded-xl px-3 py-2 transition-colors hover:text-primary"
              active-class="bg-base-200 text-primary font-bold"
            >
              <Icon icon="lucide:layout-grid" class="w-4 h-4" />
              Work
            </router-link>
          </li>
          <li>
            <router-link
              to="/timeline"
              class="rounded-xl px-3 py-2 transition-colors hover:text-primary"
              active-class="bg-base-200 text-primary font-bold"
            >
              <Icon icon="lucide:git-commit" class="w-4 h-4" />
              Experience
            </router-link>
          </li>
          <li>
            <router-link
              to="/about"
              class="rounded-xl px-3 py-2 transition-colors hover:text-primary"
              active-class="bg-base-200 text-primary font-bold"
            >
              <Icon icon="lucide:user" class="w-4 h-4" />
              About
            </router-link>
          </li>
        </ul>
      </div>

      <!-- Right Controls: 3D Settings, Theme Picker, Sound, Add Button -->
      <div class="navbar-end gap-1.5 sm:gap-2">
        <!-- 3D Experience Controls Dropdown -->
        <div class="dropdown dropdown-end">
          <label
            tabindex="0"
            class="btn btn-ghost btn-circle btn-sm"
            title="3D Card Settings"
            aria-label="3D Card Settings"
          >
            <div class="indicator">
              <Icon icon="lucide:box" class="w-5 h-5 text-primary" />
              <span class="badge badge-xs badge-primary indicator-item"
                >3D</span
              >
            </div>
          </label>
          <div
            tabindex="0"
            class="dropdown-content z-[1] menu p-4 shadow-2xl bg-base-100 rounded-2xl w-72 max-w-[calc(100vw-2rem)] border border-base-300 mt-3 space-y-3"
          >
            <div
              class="flex items-center justify-between pb-2 border-b border-base-200"
            >
              <div class="font-bold text-sm flex items-center gap-1.5">
                <Icon icon="lucide:sliders" class="w-4 h-4 text-primary" />
                3D Hover Physics
              </div>
              <span class="badge badge-sm badge-outline uppercase text-[10px]"
                >Active</span
              >
            </div>

            <!-- Tilt Intensity Selector -->
            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-base-content/70"
                >Tilt Angle Intensity</label
              >
              <div class="join w-full grid grid-cols-3">
                <button
                  class="btn btn-xs join-item"
                  :class="{ 'btn-primary': store.tiltIntensity === 'subtle' }"
                  @click="store.tiltIntensity = 'subtle'"
                >
                  Subtle (10°)
                </button>
                <button
                  class="btn btn-xs join-item"
                  :class="{ 'btn-primary': store.tiltIntensity === 'balanced' }"
                  @click="store.tiltIntensity = 'balanced'"
                >
                  Balanced (22°)
                </button>
                <button
                  class="btn btn-xs join-item"
                  :class="{ 'btn-primary': store.tiltIntensity === 'dramatic' }"
                  @click="store.tiltIntensity = 'dramatic'"
                >
                  Vivid (35°)
                </button>
              </div>
            </div>

            <!-- Holographic Glare Toggle -->
            <div class="form-control">
              <label class="label cursor-pointer py-1">
                <span
                  class="label-text text-xs font-medium flex items-center gap-1.5"
                >
                  <Icon
                    icon="lucide:sun-medium"
                    class="w-3.5 h-3.5 text-warning"
                  />
                  Hologram Glare Ray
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
                <span
                  class="label-text text-xs font-medium flex items-center gap-1.5"
                >
                  <Icon
                    icon="lucide:volume-2"
                    class="w-3.5 h-3.5 text-secondary"
                  />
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
            <Icon icon="lucide:palette" class="w-5 h-5" />
          </label>
          <ul
            tabindex="0"
            class="dropdown-content z-[1] menu p-2 shadow-2xl bg-base-100 rounded-2xl w-60 max-w-[calc(100vw-2rem)] border border-base-300 mt-3 max-h-96 overflow-y-auto"
          >
            <li
              class="menu-title text-xs font-semibold px-2 py-1 text-base-content/60"
            >
              DaisyUI Themes ({{ DAISY_THEMES.length }})
            </li>
            <li v-for="theme in DAISY_THEMES" :key="theme.id">
              <button
                class="flex items-center justify-between text-xs py-2 px-3 rounded-lg"
                :class="{ 'active font-bold': store.currentTheme === theme.id }"
                @click="store.setTheme(theme.id)"
              >
                <span class="flex items-center gap-2">
                  <Icon :icon="theme.icon" class="w-4 h-4" />
                  {{ theme.name }}
                </span>
                <span
                  class="w-2.5 h-2.5 rounded-full"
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
