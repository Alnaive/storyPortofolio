import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useStoryStore } from "./storyStore";
import { useCard3dStore } from "./card3dStore";

export const useStoryBookStore = defineStore("storyBook", () => {
  const storyStore = useStoryStore();
  const card3dStore = useCard3dStore();

  const selectedMilestoneId = ref(null);
  const isBookModalOpen = ref(false);

  const selectedMilestone = computed(() => {
    if (!selectedMilestoneId.value) return null;
    return (
      storyStore.milestones.find((m) => m.id === selectedMilestoneId.value) ||
      null
    );
  });

  const selectedMilestoneIndex = computed(() => {
    return storyStore.milestones.findIndex(
      (m) => m.id === selectedMilestoneId.value,
    );
  });

  const openMilestoneDetail = (idOrMilestone) => {
    const id =
      typeof idOrMilestone === "object" && idOrMilestone !== null
        ? idOrMilestone.id
        : idOrMilestone;
    if (!id) return;
    selectedMilestoneId.value = id;
    isBookModalOpen.value = true;
    card3dStore.playTactileSound("page-turn");
  };

  const closeMilestoneDetail = () => {
    selectedMilestoneId.value = null;
    isBookModalOpen.value = false;
  };

  const nextChapter = () => {
    const idx = selectedMilestoneIndex.value;
    if (idx !== -1 && idx < storyStore.milestones.length - 1) {
      selectedMilestoneId.value = storyStore.milestones[idx + 1].id;
      card3dStore.playTactileSound("page-turn");
    }
  };

  const prevChapter = () => {
    const idx = selectedMilestoneIndex.value;
    if (idx > 0) {
      selectedMilestoneId.value = storyStore.milestones[idx - 1].id;
      card3dStore.playTactileSound("page-turn");
    }
  };

  return {
    selectedMilestoneId,
    selectedMilestone,
    selectedMilestoneIndex,
    isBookModalOpen,
    openMilestoneDetail,
    closeMilestoneDetail,
    nextChapter,
    prevChapter,
  };
});
