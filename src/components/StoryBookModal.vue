<template>
  <Transition name="story-modal-fade">
    <div
      v-if="storyBookStore.isBookModalOpen && currentStory"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral/80 backdrop-blur-md select-none"
      @click.self="storyBookStore.closeMilestoneDetail"
    >
      <div
        class="relative w-full max-w-md sm:max-w-lg h-[88vh] sm:h-[82vh] max-h-[720px] flex flex-col bg-base-100 text-base-content rounded-3xl border border-base-300 shadow-2xl overflow-hidden"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <!-- TOP HEADER + SEGMENTED PROGRESS -->
        <div
          class="relative z-30 px-4 pt-3.5 pb-3 bg-base-200/90 backdrop-blur-md border-b border-base-300"
        >
          <!-- Segmented Progress Bars -->
          <div class="flex items-center gap-1.5 mb-3">
            <button
              v-for="(slide, i) in slides"
              :key="`seg-${i}`"
              type="button"
              class="h-1.5 flex-1 rounded-full overflow-hidden bg-base-content/15 transition-all cursor-pointer"
              :aria-label="`Go to slide ${i + 1} of ${slides.length}`"
              @click.stop="goToSlide(i)"
            >
              <div
                class="h-full bg-primary transition-all"
                :style="getSegmentStyle(i)"
              />
            </button>
          </div>

          <!-- Header Metadata & Actions -->
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="badge badge-primary badge-sm font-mono uppercase shrink-0">
                CH. {{ currentStory.romanNumeral || currentStory.chapterNum }}
              </span>
              <span class="text-base-content/30 text-xs">•</span>
              <span class="font-mono text-[11px] text-base-content/75 truncate">
                {{ currentStory.date || currentStory.year }}
              </span>
            </div>

            <div class="flex items-center gap-1.5 shrink-0">
              <!-- Auto-Advance Toggle -->
              <button
                type="button"
                class="btn btn-xs rounded-full gap-1 px-2.5"
                :class="autoAdvanceEnabled ? 'btn-primary btn-soft' : 'btn-ghost border border-base-300'"
                :title="autoAdvanceEnabled ? 'Pause auto-advance' : 'Start auto-advance'"
                @click.stop="toggleAutoAdvance"
              >
                <Icon
                  :icon="isTimerActivelyRunning ? 'lucide:pause' : 'lucide:play'"
                  class="w-3 h-3"
                />
                <span class="font-mono text-[10px] uppercase">
                  {{ autoAdvanceEnabled ? (isHovered ? 'Paused' : 'Auto') : 'Manual' }}
                </span>
              </button>

              <!-- Speed Selector -->
              <button
                v-if="autoAdvanceEnabled"
                type="button"
                class="btn btn-xs btn-ghost border border-base-300 rounded-full px-2 font-mono text-[10px]"
                title="Cycle slide duration"
                @click.stop="cycleIntervalSpeed"
              >
                {{ intervalSeconds }}s
              </button>

              <!-- Reaction Button -->
              <button
                type="button"
                class="btn btn-xs btn-ghost border border-base-300 rounded-full gap-1 px-2.5"
                @click.stop="store.addReaction(currentStory.id)"
              >
                <Icon
                  icon="lucide:heart"
                  class="w-3.5 h-3.5 text-error fill-error"
                />
                <span class="font-mono text-[11px] font-bold">
                  {{ currentStory.reactions || 0 }}
                </span>
              </button>

              <!-- Close Button -->
              <button
                type="button"
                class="btn btn-circle btn-xs btn-ghost border border-base-300"
                title="Close (Esc)"
                @click.stop="storyBookStore.closeMilestoneDetail"
              >
                <Icon icon="lucide:x" class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <!-- DESKTOP EDGE STEP BUTTONS -->
        <button
          type="button"
          class="hidden sm:flex items-center justify-start pl-2.5 absolute inset-y-20 left-0 w-12 z-20 opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
          :class="{ 'pointer-events-none !opacity-0': activeIndex === 0 }"
          aria-label="Previous slide"
          @click.stop="prevSlide"
        >
          <span class="p-1.5 rounded-full bg-base-100/90 text-base-content border border-base-300 shadow">
            <Icon icon="lucide:chevron-left" class="w-5 h-5" />
          </span>
        </button>

        <button
          type="button"
          class="hidden sm:flex items-center justify-end pr-2.5 absolute inset-y-20 right-0 w-12 z-20 opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
          :class="{ 'pointer-events-none !opacity-0': activeIndex >= slides.length - 1 }"
          aria-label="Next slide"
          @click.stop="nextSlide"
        >
          <span class="p-1.5 rounded-full bg-base-100/90 text-base-content border border-base-300 shadow">
            <Icon icon="lucide:chevron-right" class="w-5 h-5" />
          </span>
        </button>

        <!-- STORY STAGE -->
        <div
          class="relative flex-1 min-h-0 overflow-hidden bg-base-200/40"
          @click="handleStageClick"
        >
          <Transition :name="transitionName" mode="out-in">
            <!-- COVER SLIDE -->
            <div
              v-if="currentSlide?.type === 'cover'"
              :key="`cover-${currentStory.id}`"
              class="w-full h-full flex flex-col justify-end p-6 sm:p-7 relative"
            >
              <img
                v-if="currentStory.image"
                :src="currentStory.image"
                :alt="currentStory.title"
                class="absolute inset-0 w-full h-full object-cover"
              />
              <div
                v-else
                class="absolute inset-0 bg-gradient-to-br from-primary/25 via-base-200 to-base-300"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-neutral via-neutral/70 to-transparent"
              />

              <div class="relative z-10 space-y-3 text-neutral-content">
                <div
                  class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-base-100/15 backdrop-blur-md border border-neutral-content/20 text-xs font-mono"
                >
                  <Icon
                    v-if="currentStory.icon"
                    :icon="currentStory.icon"
                    class="w-3.5 h-3.5 text-primary"
                  />
                  <span v-if="currentStory.location">{{ currentStory.location }}</span>
                  <span v-else>Story Overview</span>
                </div>

                <h1 class="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                  {{ currentStory.title }}
                </h1>

                <p
                  v-if="currentStory.subtitle"
                  class="text-sm opacity-90 italic"
                >
                  "{{ currentStory.subtitle }}"
                </p>

                <p
                  v-if="currentStory.summary"
                  class="text-xs sm:text-sm leading-relaxed bg-base-100/15 backdrop-blur-md p-3.5 rounded-2xl border border-neutral-content/15"
                >
                  {{ currentStory.summary }}
                </p>
              </div>
            </div>

            <!-- NARRATIVE SLIDE -->
            <div
              v-else
              :key="`slide-${currentStory.id}-${activeIndex}`"
              class="w-full h-full p-4 sm:p-6 flex flex-col justify-center overflow-y-auto"
            >
              <div
                class="w-full h-full bg-base-100 text-base-content rounded-2xl p-5 sm:p-6 border border-base-300 shadow-sm flex flex-col justify-between overflow-y-auto"
              >
                <div class="space-y-4">
                  <div
                    class="flex items-center justify-between text-[11px] font-mono text-base-content/60 border-b border-base-300 pb-2"
                  >
                    <span class="truncate pr-2 font-medium text-base-content/85">
                      {{ currentStory.title }}
                    </span>
                    <span class="shrink-0 text-primary font-semibold">
                      {{ activeIndex + 1 }} / {{ slides.length }}
                    </span>
                  </div>

                  <p
                    class="font-serif text-sm sm:text-base leading-relaxed text-base-content/90 whitespace-pre-line"
                    :class="
                      currentSlide?.isFirstNarrative
                        ? 'first-letter:text-4xl first-letter:font-bold first-letter:mr-2 first-letter:float-left first-letter:text-primary'
                        : ''
                    "
                  >
                    {{ currentSlide?.text }}
                  </p>

                  <blockquote
                    v-if="currentSlide?.highlightQuote"
                    class="p-3.5 border-l-4 border-primary bg-base-200/70 italic text-xs sm:text-sm text-base-content/85 rounded-r-xl"
                  >
                    "{{ currentSlide.highlightQuote }}"
                  </blockquote>
                </div>
              </div>
            </div>
          </Transition>
        </div>

        <!-- BOTTOM BAR -->
        <div
          class="px-3 sm:px-4 py-2.5 bg-base-200 border-t border-base-300 flex items-center justify-between gap-2 text-xs font-mono text-base-content/80 shrink-0"
        >
          <div class="flex items-center gap-1">
            <button
              type="button"
              class="btn btn-xs btn-ghost disabled:opacity-30 px-1.5"
              :disabled="!hasPrevChapter"
              title="Previous chapter"
              @click.stop="goToPrevChapter"
            >
              <Icon icon="lucide:chevrons-left" class="w-4 h-4" />
              <span class="hidden sm:inline text-[10px]">Ch</span>
            </button>

            <button
              type="button"
              class="btn btn-xs btn-ghost disabled:opacity-30 px-1.5"
              :disabled="activeIndex === 0"
              title="Previous slide"
              @click.stop="prevSlide"
            >
              <Icon icon="lucide:chevron-left" class="w-4 h-4" />
              <span class="hidden sm:inline">Prev</span>
            </button>
          </div>

          <div class="text-center leading-tight">
            <div class="text-[11px] text-primary font-semibold">
              Slide {{ activeIndex + 1 }} / {{ slides.length }}
            </div>
            <div v-if="chapterList.length > 0" class="text-[10px] text-base-content/55">
              Ch. {{ currentChapterIndex + 1 }} of {{ chapterList.length }}
            </div>
          </div>

          <div class="flex items-center gap-1">
            <button
              type="button"
              class="btn btn-xs btn-ghost disabled:opacity-30 px-1.5"
              :disabled="activeIndex >= slides.length - 1"
              title="Next slide"
              @click.stop="nextSlide"
            >
              <span class="hidden sm:inline">Next</span>
              <Icon icon="lucide:chevron-right" class="w-4 h-4" />
            </button>

            <button
              type="button"
              class="btn btn-xs btn-ghost disabled:opacity-30 px-1.5"
              :disabled="!hasNextChapter"
              title="Next chapter"
              @click.stop="goToNextChapter"
            >
              <span class="hidden sm:inline text-[10px]">Ch</span>
              <Icon icon="lucide:chevrons-right" class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from "vue";
import { Icon } from "@iconify/vue";
import { useStoryStore } from "../stores/storyStore";
import { useStoryBookStore } from "../stores/storyBookStore";

const store = useStoryStore();
const storyBookStore = useStoryBookStore();
const currentStory = computed(() => storyBookStore.selectedMilestone);

const activeIndex = ref(0);
const direction = ref("next");

// Auto-advance timer state
const autoAdvanceEnabled = ref(false);
const isHovered = ref(false);
const speedOptions = [4000, 6000, 9000];
const speedIndex = ref(1);
const segmentFillPercent = ref(0);

let advanceTimeoutId = null;
let progressRafId = null;
let segmentStartTime = 0;

let touchStartX = 0;
let touchStartY = 0;

const intervalMs = computed(() => speedOptions[speedIndex.value] || 6000);
const intervalSeconds = computed(() => Math.round(intervalMs.value / 1000));

const chapterList = computed(() => {
  if (Array.isArray(store.milestones)) return store.milestones;
  if (Array.isArray(store.stories)) return store.stories;
  return [];
});

const currentChapterIndex = computed(() => {
  if (!currentStory.value || chapterList.value.length === 0) return -1;
  return chapterList.value.findIndex((item) => item.id === currentStory.value.id);
});

const hasPrevChapter = computed(() => currentChapterIndex.value > 0);
const hasNextChapter = computed(
  () =>
    currentChapterIndex.value !== -1 &&
    currentChapterIndex.value < chapterList.value.length - 1
);

const selectChapter = (chapter) => {
  if (!chapter) return;
  storyBookStore.openMilestoneDetail(chapter);
};

const goToPrevChapter = () => {
  if (hasPrevChapter.value) {
    selectChapter(chapterList.value[currentChapterIndex.value - 1]);
  }
};

const goToNextChapter = () => {
  if (hasNextChapter.value) {
    selectChapter(chapterList.value[currentChapterIndex.value + 1]);
  }
};

const storyChunks = computed(() => {
  const text = currentStory.value?.fullStory?.trim();
  if (!text) return [];

  const maxChars =
    typeof window !== "undefined" && window.innerWidth < 640 ? 460 : 620;
  if (text.length <= maxChars) return [text];

  const chunks = [];
  let rest = text;

  while (rest.length > 0) {
    if (rest.length <= maxChars) {
      chunks.push(rest);
      break;
    }

    let cut = rest.lastIndexOf(". ", maxChars);
    if (cut === -1 || cut < maxChars * 0.5) {
      cut = rest.lastIndexOf(" ", maxChars);
    }
    if (cut === -1) cut = maxChars;

    chunks.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }

  return chunks;
});

const slides = computed(() => {
  if (!currentStory.value) return [];
  const list = [{ type: "cover" }];

  storyChunks.value.forEach((text, idx) => {
    list.push({
      type: "narrative",
      text,
      isFirstNarrative: idx === 0,
      highlightQuote: idx === 0 ? currentStory.value.highlightQuote : null,
    });
  });

  return list;
});

const currentSlide = computed(() => slides.value[activeIndex.value] || null);

const transitionName = computed(() =>
  direction.value === "prev" ? "slide-prev" : "slide-next"
);

const isTimerActivelyRunning = computed(
  () =>
    storyBookStore.isBookModalOpen &&
    autoAdvanceEnabled.value &&
    !isHovered.value &&
    activeIndex.value < slides.value.length - 1
);

const clearTimers = () => {
  if (advanceTimeoutId) {
    clearTimeout(advanceTimeoutId);
    advanceTimeoutId = null;
  }
  if (progressRafId) {
    cancelAnimationFrame(progressRafId);
    progressRafId = null;
  }
};

const startSlideTimer = () => {
  clearTimers();
  segmentFillPercent.value = 0;

  if (!isTimerActivelyRunning.value) return;

  segmentStartTime = performance.now();
  const duration = intervalMs.value;

  const tickProgress = (now) => {
    if (!isTimerActivelyRunning.value) return;
    const elapsed = now - segmentStartTime;
    const pct = Math.min((elapsed / duration) * 100, 100);
    segmentFillPercent.value = pct;
    if (pct < 100) {
      progressRafId = requestAnimationFrame(tickProgress);
    }
  };

  progressRafId = requestAnimationFrame(tickProgress);

  advanceTimeoutId = setTimeout(() => {
    if (activeIndex.value < slides.value.length - 1) {
      direction.value = "next";
      activeIndex.value += 1;
    } else {
      autoAdvanceEnabled.value = false;
      clearTimers();
    }
  }, duration);
};

const getSegmentStyle = (index) => {
  if (index < activeIndex.value) {
    return { width: "100%", opacity: "0.65", transitionDuration: "150ms" };
  }
  if (index === activeIndex.value) {
    const width = autoAdvanceEnabled.value
      ? `${segmentFillPercent.value}%`
      : "100%";
    return { width, opacity: "1", transitionDuration: "0ms" };
  }
  return { width: "0%", opacity: "1", transitionDuration: "150ms" };
};

const toggleAutoAdvance = () => {
  autoAdvanceEnabled.value = !autoAdvanceEnabled.value;
  if (autoAdvanceEnabled.value && activeIndex.value >= slides.value.length - 1) {
    activeIndex.value = 0;
  }
  startSlideTimer();
};

const cycleIntervalSpeed = () => {
  speedIndex.value = (speedIndex.value + 1) % speedOptions.length;
  startSlideTimer();
};

const goToSlide = (index) => {
  if (
    index < 0 ||
    index >= slides.value.length ||
    index === activeIndex.value
  )
    return;
  direction.value = index > activeIndex.value ? "next" : "prev";
  activeIndex.value = index;
};

const nextSlide = () => {
  if (activeIndex.value < slides.value.length - 1) {
    goToSlide(activeIndex.value + 1);
  }
};

const prevSlide = () => {
  if (activeIndex.value > 0) {
    goToSlide(activeIndex.value - 1);
  }
};

const handleStageClick = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  if (x < rect.width * 0.32) {
    prevSlide();
  } else {
    nextSlide();
  }
};

const onTouchStart = (e) => {
  const touch = e.changedTouches?.[0];
  if (!touch) return;
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
};

const onTouchEnd = (e) => {
  const touch = e.changedTouches?.[0];
  if (!touch) return;
  const dx = touch.clientX - touchStartX;
  const dy = touch.clientY - touchStartY;

  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    if (dx < 0) nextSlide();
    else prevSlide();
  }
};

watch([activeIndex, isTimerActivelyRunning, intervalMs], () => {
  startSlideTimer();
});

watch(currentStory, () => {
  clearTimers();
  segmentFillPercent.value = 0;
  activeIndex.value = 0;
  direction.value = "next";
  startSlideTimer();
});

watch(
  () => storyBookStore.isBookModalOpen,
  (isOpen) => {
    if (typeof window !== "undefined") {
      document.body.style.overflow = isOpen ? "hidden" : "";
    }
    if (!isOpen) {
      clearTimers();
    } else {
      startSlideTimer();
    }
  },
  { immediate: true }
);

const handleKeyDown = (e) => {
  if (!storyBookStore.isBookModalOpen) return;
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
  if (e.key === " ") {
    e.preventDefault();
    toggleAutoAdvance();
  }
  if (e.key === "Escape") storyBookStore.closeMilestoneDetail();
};

onMounted(() => window.addEventListener("keydown", handleKeyDown));
onUnmounted(() => {
  clearTimers();
  document.body.style.overflow = "";
  window.removeEventListener("keydown", handleKeyDown);
});
</script>

<style scoped>
.story-modal-fade-enter-active,
.story-modal-fade-leave-active {
  transition: opacity 0.22s ease;
}
.story-modal-fade-enter-from,
.story-modal-fade-leave-to {
  opacity: 0;
}

.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: transform 0.22s ease, opacity 0.22s ease;
}

.slide-next-enter-from {
  opacity: 0;
  transform: translateX(24px);
}
.slide-next-leave-to {
  opacity: 0;
  transform: translateX(-24px);
}

.slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-24px);
}
.slide-prev-leave-to {
  opacity: 0;
  transform: translateX(24px);
}
</style>