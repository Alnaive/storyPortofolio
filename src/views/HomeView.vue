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
import { useStoryStore } from '../stores/storyStore';

const route = useRoute();
const store = useStoryStore();

onMounted(() => {
  // If route has story ID (e.g. /story/story-1), open book modal automatically!
  if (route.params.id) {
    store.openMilestoneDetail(route.params.id);
  }
});
</script>
