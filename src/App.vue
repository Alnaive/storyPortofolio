<template>
  <div class="app-shell min-h-screen flex flex-col bg-base-100 text-base-content selection:bg-primary selection:text-primary-content">
    <!-- Navbar with 3D Controls and DaisyUI Theme Picker -->
    <Navbar class="print:hidden" />

    <!-- Routed Pages: Home Story Showcase, Timeline, About -->
    <main class="app-main flex-1">
      <router-view />
    </main>

    <!-- The Leatherbound Manuscript Book Modal -->
    <StoryBookModal class="print:hidden" />

    <!-- Inscribe New Chapter Modal -->
    <AddStoryModal class="print:hidden" />

    <!-- Footer -->
    <Footer class="print:hidden" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Navbar from './components/Navbar.vue';
import StoryBookModal from './components/StoryBookModal.vue';
import AddStoryModal from './components/AddStoryModal.vue';
import Footer from './components/Footer.vue';
import { useThemeStore } from './stores/themeStore';

const themeStore = useThemeStore();

onMounted(() => {
  themeStore.setTheme(themeStore.currentTheme);
});
</script>

<style>
@media print {
  @page {
    size: A4 portrait;
    margin: 10mm;
  }

  html,
  body {
    background: #ffffff !important;
    color: #111827 !important;
    margin: 0 !important;
    padding: 0 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .app-shell {
    display: block !important;
    min-height: auto !important;
    background: #ffffff !important;
  }

  .app-main {
    flex: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }
}
</style>