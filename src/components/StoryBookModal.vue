<template>
  <Transition name="book-fade">
    <div
      v-if="store.isBookModalOpen && currentStory"
      class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-hidden select-none"
      @click.self="store.closeMilestoneDetail"
    >
      <div
        class="relative w-full max-w-5xl h-[88vh] sm:h-[82vh] max-h-[720px] flex flex-col items-center justify-center"
      >
        <!-- TOP CONTROL BAR -->
        <div
          class="w-full flex items-center justify-between pb-2 px-2 text-amber-100/90 z-30"
        >
          <div class="flex items-center gap-2 sm:gap-3">
            <span
              class="font-serif font-bold text-xs sm:text-sm tracking-wide text-amber-300"
            >
              Chapter {{ currentStory.romanNumeral || currentStory.chapterNum }}
            </span>
            <span
              class="text-[11px] sm:text-xs font-mono text-amber-200/60 hidden sm:inline"
              >| {{ currentStory.date || currentStory.year }}</span
            >
          </div>

          <button
            class="btn btn-circle btn-sm bg-neutral-900/90 text-amber-200 border border-amber-700/50 hover:bg-amber-900 hover:text-white shadow-xl"
            @click="store.closeMilestoneDetail"
            title="Close Book (Esc)"
          >
            <Icon icon="lucide:x" class="w-4 h-4" />
          </button>
        </div>

        <!-- HARDCOVER BOOK WRAPPER -->
        <div
          ref="modalWrapper"
          class="relative w-full flex-1 bg-[#1a110b] rounded-2xl p-1.5 sm:p-3.5 shadow-[0_25px_60px_rgba(0,0,0,0.9)] border-2 border-[#422a1b] flex items-center justify-center overflow-hidden min-h-0"
        >
          <!-- PageFlip Container -->
          <div
            ref="bookContainer"
            class="flip-book-container w-full h-full flex items-center justify-center"
          >
            <!-- 1. FRONT COVER -->
            <div
              class="page-sheet page-cover relative overflow-hidden bg-[#241712] border border-[#dfd5c3]"
            >
              <img
                v-if="currentStory.image"
                :src="currentStory.image"
                :alt="currentStory.title"
                class="w-full h-full object-cover"
              />
              <div
                v-else
                class="w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-[#3b2519] to-[#1c120c] text-amber-100 text-center"
              >
                <Icon
                  v-if="currentStory.icon"
                  :icon="currentStory.icon"
                  class="w-8 h-8 sm:w-10 sm:h-10 text-amber-400 mb-2 sm:mb-3"
                />
                <h2
                  class="font-serif text-base sm:text-lg font-bold text-amber-200"
                >
                  {{ currentStory.title }}
                </h2>
              </div>
            </div>

            <!-- 2. INSIDE TITLE PAGE -->
            <div
              class="page-sheet bg-[#fcf9f2] p-3 sm:p-5 flex flex-col justify-between border border-[#dfd5c3]"
            >
              <div
                class="border-2 border-[#c2b097] p-3 sm:p-4 w-full h-full flex flex-col justify-between text-center relative"
              >
                <div class="space-y-1">
                  <div
                    class="flex items-center justify-center gap-1.5 sm:gap-2 text-[#7f5831]"
                  >
                    <Icon
                      v-if="currentStory.icon"
                      :icon="currentStory.icon"
                      class="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    />
                    <span
                      class="font-serif text-[10px] sm:text-xs uppercase tracking-widest font-bold"
                      >Chapter
                      {{
                        currentStory.romanNumeral || currentStory.chapterNum
                      }}</span
                    >
                  </div>
                  <p
                    class="font-mono text-[10px] sm:text-[11px] text-[#8a7761]"
                  >
                    {{ currentStory.date }} ({{ currentStory.year }})
                  </p>
                </div>

                <div class="my-auto space-y-1 sm:space-y-2">
                  <h1
                    class="font-serif text-base sm:text-lg lg:text-xl font-bold text-[#2f251c] leading-tight"
                  >
                    {{ currentStory.title }}
                  </h1>
                  <p
                    v-if="currentStory.subtitle"
                    class="font-serif italic text-[11px] sm:text-xs text-[#634e38]"
                  >
                    "{{ currentStory.subtitle }}"
                  </p>
                  <div class="w-8 h-0.5 bg-[#7f5831] mx-auto my-1"></div>
                  <p
                    v-if="currentStory.location"
                    class="font-mono text-[9px] sm:text-[10px] text-[#8e7b64] uppercase tracking-wider"
                  >
                    📍 {{ currentStory.location }}
                  </p>
                </div>

                <div
                  v-if="currentStory.summary"
                  class="bg-[#efe6d6] p-2 sm:p-2.5 rounded-lg border border-[#d9ccb7] text-left"
                >
                  <span
                    class="text-[8px] sm:text-[9px] font-mono uppercase tracking-wider text-[#7e6951] font-bold block mb-0.5"
                    >Overview</span
                  >
                  <p
                    class="font-serif text-[10px] sm:text-[11px] text-[#423327] leading-snug"
                  >
                    {{ currentStory.summary }}
                  </p>
                </div>
              </div>
            </div>

            <!-- 3. INNER NARRATIVE PAGES -->
            <div
              v-for="(page, idx) in storyPages"
              :key="`narrative-page-${idx}`"
              class="page-sheet bg-[#fcf9f2] p-4 sm:p-6 border border-[#dfd5c3] flex flex-col justify-between h-full select-none"
            >
              <!-- Header -->
              <div
                class="flex items-center justify-between border-b border-[#dfd5c3] pb-1.5 sm:pb-2 shrink-0"
              >
                <span
                  class="font-mono text-[10px] sm:text-[11px] text-[#8a7761]"
                >
                  {{ currentStory.date }}
                </span>

                <button
                  class="btn btn-xs rounded-full bg-[#eedfcb] hover:bg-[#e4d0b7] text-[#933838] border border-[#d6c3aa] gap-1 shadow-sm px-2"
                  @click="store.addReaction(currentStory.id)"
                >
                  <Icon icon="lucide:heart" class="w-3 h-3 fill-[#933838]" />
                  <span class="font-bold text-[10px]">{{
                    currentStory.reactions || 0
                  }}</span>
                </button>
              </div>

              <!-- Content Body -->
              <div
                class="flex-1 flex flex-col justify-start py-2 sm:py-3 overflow-hidden"
              >
                <div
                  class="font-serif text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[#2f251c] space-y-2 sm:space-y-3"
                >
                  <p
                    :class="
                      idx === 0
                        ? 'first-letter:text-3xl sm:first-letter:text-4xl first-letter:font-black first-letter:font-serif first-letter:mr-1.5 sm:first-letter:mr-2 first-letter:float-left first-letter:text-[#7f5831]'
                        : ''
                    "
                    class="whitespace-pre-line text-justify"
                  >
                    {{ page.text }}
                  </p>
                </div>

                <blockquote
                  v-if="idx === 0 && currentStory.highlightQuote"
                  class="mt-3 p-2 sm:p-3 border-l-2 border-[#7f5831] bg-[#f4ebe0] italic text-[11px] sm:text-xs text-[#523d2b] rounded-r-lg shrink-0"
                >
                  "{{ currentStory.highlightQuote }}"
                </blockquote>
              </div>

              <!-- Footer -->
              <div
                class="border-t border-[#dfd5c3] pt-1.5 sm:pt-2 flex items-center justify-between font-serif text-[10px] sm:text-[11px] text-[#8e7b64] shrink-0 mt-auto"
              >
                <span class="italic">— Page {{ page.pageNum }} —</span>
                <span
                  class="font-mono text-[9px] sm:text-[10px] uppercase opacity-75"
                  >CH.
                  {{
                    currentStory.romanNumeral || currentStory.chapterNum
                  }}</span
                >
              </div>
            </div>

            <!-- 4. BACK COVER -->
            <div
              class="page-sheet page-cover relative overflow-hidden bg-[#241712] border border-[#dfd5c3]"
            >
              <img
                v-if="currentStory.image"
                :src="currentStory.image"
                :alt="currentStory.title"
                class="w-full h-full object-cover filter brightness-50"
              />
              <div
                class="absolute inset-0 flex flex-col items-center justify-center p-6 text-amber-100 text-center bg-black/40"
              >
                <Icon
                  icon="lucide:sparkles"
                  class="w-6 h-6 text-amber-300 mb-2"
                />
                <p class="font-serif italic text-xs text-amber-200/90">
                  To Be Continued
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- BOTTOM CONTROL BAR -->
        <div
          class="mt-2 sm:mt-3 flex items-center gap-2 sm:gap-4 bg-[#1a110b]/90 backdrop-blur-md px-4 sm:px-5 py-1.5 rounded-full border border-[#422a1b] text-amber-100 shadow-2xl z-30"
        >
          <button
            class="btn btn-xs btn-ghost text-amber-200 disabled:opacity-30 font-serif gap-1 px-1 sm:px-2"
            :disabled="currentPage === 0"
            @click="flipPrev"
          >
            <Icon icon="lucide:chevron-left" class="w-4 h-4" />
            <span class="hidden sm:inline">Prev</span>
          </button>

          <span
            class="font-mono text-[11px] sm:text-xs text-amber-300/90 tracking-wider sm:tracking-widest"
          >
            {{ displayPageNumbers }}
          </span>

          <button
            class="btn btn-xs btn-ghost text-amber-200 disabled:opacity-30 font-serif gap-1 px-1 sm:px-2"
            :disabled="currentPage >= totalPages - 1"
            @click="flipNext"
          >
            <span class="hidden sm:inline">Next</span>
            <Icon icon="lucide:chevron-right" class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from "vue";
import { Icon } from "@iconify/vue";
import { PageFlip } from "page-flip";
import { useStoryStore } from "../stores/storyStore";

const store = useStoryStore();
const currentStory = computed(() => store.selectedMilestone);

const bookContainer = ref(null);
const modalWrapper = ref(null);
let pageFlipInstance = null;
let resizeObserver = null;

const currentPage = ref(0);
const totalPages = ref(0);

watch(
  () => store.isBookModalOpen,
  (isOpen) => {
    if (typeof window !== "undefined") {
      document.body.style.overflow = isOpen ? "hidden" : "";
    }
  },
  { immediate: true },
);

const storyPages = computed(() => {
  if (!currentStory.value || !currentStory.value.fullStory) return [];

  const text = currentStory.value.fullStory;
  const width = typeof window !== "undefined" ? window.innerWidth : 1024;

  let maxCharsPerPage = 850;
  if (width < 640) {
    maxCharsPerPage = 750;
  } else if (width < 1024) {
    maxCharsPerPage = 700;
  }

  if (text.length <= maxCharsPerPage) {
    return [{ text, pageNum: 1 }];
  }

  const pages = [];
  let remainingText = text;
  let pageCounter = 1;

  while (remainingText.length > 0) {
    if (remainingText.length <= maxCharsPerPage) {
      pages.push({ text: remainingText, pageNum: pageCounter });
      break;
    }

    let cutIndex = remainingText.lastIndexOf(". ", maxCharsPerPage);
    if (cutIndex === -1 || cutIndex < maxCharsPerPage * 0.5) {
      cutIndex = remainingText.lastIndexOf(" ", maxCharsPerPage);
    }
    if (cutIndex === -1) cutIndex = maxCharsPerPage;

    pages.push({
      text: remainingText.slice(0, cutIndex + 1).trim(),
      pageNum: pageCounter++,
    });
    remainingText = remainingText.slice(cutIndex + 1).trim();
  }

  return pages;
});

const displayPageNumbers = computed(() => {
  if (totalPages.value === 0) return "";
  const isMobile = window.innerWidth < 768;

  if (
    isMobile ||
    currentPage.value === 0 ||
    currentPage.value === totalPages.value - 1
  ) {
    return `Page ${currentPage.value + 1} of ${totalPages.value}`;
  }

  const leftPage = currentPage.value + 1;
  const rightPage = Math.min(currentPage.value + 2, totalPages.value);
  return `Pages ${leftPage}-${rightPage} of ${totalPages.value}`;
});

const initFlipBook = () => {
  if (!bookContainer.value || !modalWrapper.value) return;

  const rect = modalWrapper.value.getBoundingClientRect();
  const isMobile = window.innerWidth < 768;

  // On mobile, availableWidth represents the entire two-page spread width
  const availableWidth = isMobile ? rect.width * 0.92 : rect.width * 0.47;
  const availableHeight = rect.height * 0.9;

  if (pageFlipInstance) {
    pageFlipInstance.destroy();
  }

  pageFlipInstance = new PageFlip(bookContainer.value, {
    width: Math.max(availableWidth, 240),
    height: Math.max(availableHeight, 360),
    size: "stretch",
    minWidth: 240,
    maxWidth: 500,
    minHeight: 360,
    maxHeight: 680,
    maxShadowOpacity: 0.4,
    showCover: true,
    usePortrait: isMobile,
    autoSize: true,
    flippingTime: 800,
    useMouseEvents: true,
    startZIndex: 1,
  });

  const pageElements = bookContainer.value.querySelectorAll(".page-sheet");
  pageFlipInstance.loadFromHTML(pageElements);

  totalPages.value = pageFlipInstance.getPageCount();

  pageFlipInstance.on("flip", (e) => {
    currentPage.value = e.data;
  });
};

// Force directional animation via flip(targetIndex, corner)
const flipNext = () => {
  if (!pageFlipInstance) return;
  const target = Math.min(currentPage.value + 1, totalPages.value - 1);
  if (target !== currentPage.value) {
    pageFlipInstance.flip(target, "bottom");
  }
};

const isReversing = ref(false);

const flipPrev = () => {
  if (!pageFlipInstance) return;

  const isMobile = window.innerWidth < 768;
  if (isMobile) {
    isReversing.value = true;
    const target = Math.max(currentPage.value - 1, 0);

    // Trigger turn and clear animation flag after completion
    pageFlipInstance.turnToPage(target);
    setTimeout(() => {
      isReversing.value = false;
    }, 400);
  } else {
    pageFlipInstance.flipPrev("top");
  }
};

const setupResizeObserver = () => {
  if (!modalWrapper.value) return;
  resizeObserver = new ResizeObserver(() => {
    initFlipBook();
  });
  resizeObserver.observe(modalWrapper.value);
};

watch(currentStory, async () => {
  await nextTick();
  initFlipBook();
});

const handleKeyDown = (e) => {
  if (!store.isBookModalOpen) return;
  if (e.key === "ArrowLeft") flipPrev();
  if (e.key === "ArrowRight") flipNext();
  if (e.key === "Escape") store.closeMilestoneDetail();
};

onMounted(() => {
  nextTick(() => {
    initFlipBook();
    setupResizeObserver();
  });
  window.addEventListener("keydown", handleKeyDown);
});

onUnmounted(() => {
  document.body.style.overflow = "";
  if (pageFlipInstance) pageFlipInstance.destroy();
  if (resizeObserver) resizeObserver.disconnect();
  window.removeEventListener("keydown", handleKeyDown);
});
</script>

<style scoped>
.page-sheet {
  background-image: linear-gradient(to bottom right, #fcf9f2, #faf4ea, #f5ebd9);
  /* Ensures inner content scales smoothly on small screens */
  box-sizing: border-box;
}

@media (max-width: 640px) {
  .page-sheet {
    padding: 0.5rem !important;
  }
  .page-sheet h1 {
    font-size: 0.875rem !important;
  }
  .page-sheet p {
    font-size: 0.65rem !important;
    line-height: 1.25 !important;
  }
}

.book-fade-enter-active,
.book-fade-leave-active {
  transition: opacity 0.3s ease;
}
.book-fade-enter-from,
.book-fade-leave-to {
  opacity: 0;
}
</style>
