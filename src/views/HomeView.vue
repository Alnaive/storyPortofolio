<template>
  <div>
    <!-- Hero Section with Narrative & 3D Holo ID Card -->
    <HeroSection />

    <!-- Story Chapters with 3D Hover Cards, Filters, and Book Modal Triggers -->
    <StorySection />

    <!-- 3D Skills & Craft Pillars -->
    <SkillsBadge3D />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import HeroSection from '../components/HeroSection.vue';
import StorySection from '../components/StorySection.vue';
import SkillsBadge3D from '../components/SkillsBadge3D.vue';
import { useStoryBookStore } from '../stores/storyBookStore';

const route = useRoute();
const storyBookStore = useStoryBookStore();

onMounted(() => {
  // If route has story ID (e.g. /story/story-1), open book modal automatically!
  if (route.params.id) {
    storyBookStore.openMilestoneDetail(route.params.id);
  }
});
</script>
