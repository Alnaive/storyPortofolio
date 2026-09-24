<template>
  <div
    class="flipbook-wrapper flex flex-col items-center justify-center w-full h-full relative"
  >
    <!-- Outer Shell Frame -->
    <div
      class="bg-[#241712] rounded-2xl p-2 sm:p-3.5 shadow-2xl border-2 border-[#5c3e28] relative"
    >
      <div
        ref="bookContainer"
        class="flip-book-container overflow-hidden rounded-xl"
      >
        <!-- DYNAMIC PAGE LOOP -->
        <div
          v-for="(page, idx) in pages"
          :key="idx"
          class="page-sheet select-none overflow-hidden"
        >
          <!-- VERSO PAGE (Cover / First Page / Even Pages) -->
          <div
            v-if="idx === 0"
            class="p-5 lg:p-8 pt-8 flex flex-col justify-between relative bg-gradient-to-br from-[#faf6ee] via-[#f5efe2] to-[#eee4d0] h-full"
          >
            <!-- Chapter Header -->
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span
                  class="font-serif font-bold text-xs uppercase tracking-widest text-[#7f5831]"
                >
                  Chapter {{ story.romanNumeral || "I" }}
                </span>
                <span class="w-1 h-1 rounded-full bg-[#a88a68]" />
                <span class="text-xs font-mono text-[#8a7761]">{{
                  story.year
                }}</span>
              </div>
              <h2
                class="font-serif text-2xl lg:text-3xl font-black text-[#2c241e] tracking-tight"
              >
                {{ story.title }}
              </h2>
              <p
                v-if="story.subtitle"
                class="font-serif italic text-xs text-[#7f5831]"
              >
                "{{ story.subtitle }}"
              </p>
            </div>

            <!-- Chapter Cover Image -->
            <div
              v-if="story.image"
              class="my-auto relative rounded-xl overflow-hidden border border-[#d6c8b2] shadow-md"
            >
              <img
                :src="story.image"
                :alt="story.title"
                class="w-full h-48 object-cover"
              />
              <div
                v-if="story.location"
                class="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] font-mono text-amber-100 flex items-center gap-1"
              >
                <Icon icon="lucide:map-pin" class="w-3 h-3 text-amber-400" />
                <span>{{ story.location }}</span>
              </div>
            </div>

            <!-- Highlight Quote / Accent Block -->
            <div
              v-if="story.quote"
              class="p-3 rounded-xl bg-[#eadeca] border border-[#d3c3ab] text-xs font-serif italic text-[#4a3b2c] leading-relaxed"
            >
              "{{ story.quote }}"
            </div>

            <!-- Page Footer -->
            <div
              class="pt-2 border-t border-[#dfd5c3] flex items-center justify-between text-xs text-[#8e7b64] font-serif"
            >
              <span>Chapter Overview</span>
              <span>— Page 1 —</span>
            </div>
          </div>

          <!-- RECTO PAGE (Narrative Content Pages) -->
          <div
            v-else
            class="p-5 lg:p-8 pt-8 flex flex-col justify-start relative bg-gradient-to-bl from-[#fcf9f2] via-[#faf4ea] to-[#f7f0e4] h-full"
          >
            <!-- Antique Watermark -->
            <div
              class="absolute top-3 right-10 text-[#c5b79e] pointer-events-none select-none"
            >
              <Icon icon="lucide:book-open" class="w-5 h-5 opacity-35" />
            </div>

            <!-- Page Header -->
            <div
              class="flex items-center justify-between border-b border-[#dfd5c3] pb-2 shrink-0"
            >
              <span class="font-mono text-xs text-[#8a7761]">
                Record Date: {{ story.date }}
              </span>

              <button
                class="btn btn-xs rounded-full bg-[#eedfcb] hover:bg-[#e4d0b7] text-[#933838] border border-[#d6c3aa] gap-1.5 shadow-sm"
                @click="$emit('addReaction')"
              >
                <Icon icon="lucide:heart" class="w-3.5 h-3.5 fill-[#933838]" />
                <span class="font-bold text-xs"
                  >{{ story.reactions || 0 }} Marks</span
                >
              </button>
            </div>

            <!-- Main Narrative Text -->
            <div
              class="font-serif text-sm lg:text-[15px] leading-relaxed text-[#2f251c] space-y-2.5 mt-3 shrink-0"
            >
              <p
                :class="
                  idx === 1
                    ? 'first-letter:text-4xl first-letter:font-black first-letter:font-serif first-letter:mr-2 first-letter:float-left first-letter:text-[#7f5831]'
                    : ''
                "
                class="whitespace-pre-line leading-relaxed"
              >
                {{ page }}
              </p>
            </div>

            <!-- Ledger Metrics -->
            <div
              v-if="story.metrics && story.metrics.length > 0"
              class="mt-2.5 p-2.5 rounded-xl bg-[#efe6d6] border border-[#d9ccb7] shrink-0"
            >
              <div
                class="text-[11px] font-mono uppercase tracking-wider text-[#7e6951] mb-1.5 font-bold flex items-center gap-1"
              >
                <Icon icon="lucide:clipboard-list" class="w-3.5 h-3.5" />
                Archival Metrics
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div
                  v-for="m in story.metrics"
                  :key="m.label"
                  class="bg-[#fcf8f0] p-1.5 rounded-lg border border-[#e1d5c2] text-center"
                >
                  <div class="text-[10px] text-[#8c7860] font-sans">
                    {{ m.label }}
                  </div>
                  <div class="text-xs font-black text-[#5a3e22] font-mono">
                    {{ m.value }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Bookplate Tags -->
            <div
              v-if="story.tags && story.tags.length > 0"
              class="flex flex-wrap gap-1.5 pt-2 shrink-0"
            >
              <span
                v-for="tag in story.tags"
                :key="tag"
                class="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#eee3d1] text-[#634e38] border border-[#d7c6b0]"
              >
                <Icon icon="lucide:hash" class="w-3 h-3 text-[#967d60]" />
                {{ tag }}
              </span>
            </div>

            <!-- Decorative Filler Line -->
            <div class="flex-1 flex items-center justify-center py-2">
              <div
                class="w-full flex items-center justify-center gap-3 text-[#c2b097] opacity-60"
              >
                <span class="h-px bg-[#dfd5c3] flex-1" />
                <Icon
                  icon="lucide:feather"
                  class="w-4 h-4 text-[#967d60] shrink-0"
                />
                <span class="h-px bg-[#dfd5c3] flex-1" />
              </div>
            </div>

            <!-- Page Footer -->
            <div
              class="pt-2 border-t border-[#dfd5c3] flex items-center justify-between mt-auto shrink-0 font-serif text-xs text-[#8e7b64]"
            >
              <span class="italic">— Page {{ idx + 1 }} —</span>
              <span>Memoir Ledger</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Bar -->
    <div
      class="mt-4 flex items-center gap-4 bg-[#1f1510] px-5 py-2 rounded-xl border border-[#5c3e28] text-amber-100 shadow-2xl z-30"
    >
      <button
        class="btn btn-xs bg-[#5a3e22] hover:bg-[#432d18] text-[#f7efe1] border-none gap-1 font-serif disabled:opacity-30"
        :disabled="currentPage === 0"
        @click="flipPrev"
      >
        <Icon icon="lucide:chevron-left" class="w-3.5 h-3.5" />
        <span>Previous</span>
      </button>

      <span class="font-serif text-xs text-amber-200/80 italic">
        Page {{ currentPage + 1 }} of {{ totalPages }}
      </span>

      <button
        class="btn btn-xs bg-[#5a3e22] hover:bg-[#432d18] text-[#f7efe1] border-none gap-1 font-serif disabled:opacity-30"
        :disabled="currentPage >= totalPages - 1"
        @click="flipNext"
      >
        <span>Next</span>
        <Icon icon="lucide:chevron-right" class="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from "vue";
import { Icon } from "@iconify/vue";
import { PageFlip } from "page-flip";

const props = defineProps({
  story: { type: Object, required: true },
  pages: { type: Array, required: true },
});

defineEmits(["addReaction"]);

const bookContainer = ref(null);
let pageFlipInstance = null;
const currentPage = ref(0);
const totalPages = ref(0);

const initFlipBook = () => {
  if (!bookContainer.value) return;

  if (pageFlipInstance) {
    pageFlipInstance.destroy();
  }

  pageFlipInstance = new PageFlip(bookContainer.value, {
    width: 460,
    height: 600,
    size: "stretch",
    minWidth: 300,
    maxWidth: 520,
    minHeight: 400,
    maxHeight: 720,
    maxShadowOpacity: 0.5,
    showCover: true,
    mobileScrollSupport: false,
  });

  const pageElements = bookContainer.value.querySelectorAll(".page-sheet");
  pageFlipInstance.loadFromHTML(pageElements);

  totalPages.value = pageFlipInstance.getPageCount();

  pageFlipInstance.on("flip", (e) => {
    currentPage.value = e.data;
  });
};

const flipNext = () => pageFlipInstance?.flipNext();
const flipPrev = () => pageFlipInstance?.flipPrev();

watch(
  () => props.pages,
  async () => {
    await nextTick();
    initFlipBook();
  },
  { deep: true },
);

onMounted(() => {
  initFlipBook();
});

onUnmounted(() => {
  if (pageFlipInstance) {
    pageFlipInstance.destroy();
  }
});
</script>
