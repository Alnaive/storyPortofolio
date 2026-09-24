<template>
  <div class="min-h-screen flex flex-col bg-base-100 text-base-content selection:bg-primary selection:text-primary-content">
    <!-- Navbar with 3D Controls and DaisyUI Theme Picker -->
    <Navbar />

    <!-- Routed Pages: Home Story Showcase, Timeline, About -->
    <main class="flex-1">
      <router-view />
    </main>

    <!-- The Leatherbound Manuscript Book Modal -->
    <StoryBookModal />

    <!-- Inscribe New Chapter Modal -->
    <AddStoryModal />

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Navbar from './components/Navbar.vue';
import StoryBookModal from './components/StoryBookModal.vue';
import AddStoryModal from './components/AddStoryModal.vue';
import Footer from './components/Footer.vue';
import { useStoryStore } from './stores/storyStore';

const store = useStoryStore();

onMounted(() => {
  store.setTheme(store.currentTheme);
});
</script>

<style>
</style>