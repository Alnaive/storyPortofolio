<template>
  <div class="min-h-screen bg-base-100 text-base-content py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-5xl mx-auto space-y-10">

      <!-- Top Action Bar (Not part of cvRef, so excluded from PDF) -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-base-200/50 border border-base-300">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-base-content/70">
          <Icon icon="lucide:file-text" class="w-4 h-4 text-primary" />
          Interactive Curriculum Vitae
        </div>
        <div class="flex items-center gap-3">
          <a
            :href="`mailto:${cv.header.email}`"
            class="btn btn-sm btn-ghost gap-2"
          >
            <Icon icon="lucide:mail" class="w-4 h-4" />
            Contact Me
          </a>
          <button
            type="button"
            :disabled="isExporting"
            @click="downloadPdf"
            class="btn btn-sm btn-primary gap-2 shadow-md shadow-primary/20"
          >
            <Icon icon="lucide:download" class="w-4 h-4" />
            {{ isExporting ? 'Generating PDF...' : 'Download PDF' }}
          </button>
        </div>
      </div>

      <!-- CV Paper Container (Captured by html2pdf.js) -->
      <main
        ref="cvRef"
        class="pdf-cv card bg-base-100 border border-base-300 shadow-xl p-6 sm:p-10 lg:p-12 space-y-8 rounded-3xl"
      >
        <!-- Header Section -->
        <header class="pdf-block border-b border-base-200 pb-6 space-y-4">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight text-base-content">
                {{ cv.header.name }}
              </h1>
              <p class="text-base font-semibold text-primary mt-1">
                {{ cv.header.title }}
              </p>
            </div>

            <div class="flex flex-wrap gap-2 text-xs">
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-base-200 font-medium">
                <Icon icon="lucide:map-pin" class="w-3.5 h-3.5 text-primary" />
                {{ cv.header.location }}
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-base-200 font-medium">
                <Icon icon="lucide:phone" class="w-3.5 h-3.5 text-primary" />
                {{ cv.header.phone }}
              </span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm pt-2">
            <a
              :href="`mailto:${cv.header.email}`"
              class="flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors"
            >
              <Icon icon="lucide:mail" class="w-4 h-4 text-primary" />
              {{ cv.header.email }}
            </a>
            <span class="text-base-content/30">•</span>
            <a
              :href="cv.header.website.url"
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors font-mono"
            >
              <Icon icon="lucide:globe" class="w-4 h-4 text-primary" />
              {{ cv.header.website.label }}
            </a>
          </div>
        </header>

        <!-- Summary -->
        <section class="space-y-3">
          <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2">
            <Icon icon="lucide:user-check" class="w-4 h-4" />
            Professional Summary
          </h2>
          <p class="pdf-block text-sm sm:text-base leading-relaxed text-base-content/80">
            {{ cv.summary }}
          </p>
        </section>

        <!-- Work Experience -->
        <section class="space-y-6">
          <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2">
            <Icon icon="lucide:briefcase" class="w-4 h-4" />
            Work Experience
          </h2>

          <div class="space-y-6">
            <div
              v-for="exp in cv.experiences"
              :key="exp.id"
              class="pdf-block space-y-2 border-l-2 pl-4 sm:pl-6 relative"
              :class="exp.isCurrent ? 'border-primary/30' : 'border-base-300'"
            >
              <span
                class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full"
                :class="exp.isCurrent ? 'bg-primary' : 'bg-base-300'"
              ></span>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 class="font-bold text-base sm:text-lg text-base-content">
                  {{ exp.role }}
                  <span class="text-sm font-normal text-base-content/70">· {{ exp.company }}</span>
                </h3>
                <span class="badge badge-sm badge-ghost font-mono text-xs shrink-0">{{ exp.period }}</span>
              </div>
              <ul class="list-disc list-outside ml-4 text-xs sm:text-sm text-base-content/75 space-y-1.5 pt-1">
                <li v-for="(item, idx) in exp.highlights" :key="idx">
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Education -->
        <section class="space-y-4">
          <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2">
            <Icon icon="lucide:graduation-cap" class="w-4 h-4" />
            Education
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="edu in cv.education"
              :key="edu.id"
              class="pdf-block p-4 rounded-2xl bg-base-200/50 border border-base-200 space-y-1"
            >
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-sm text-base-content">{{ edu.institution }}</h3>
                <span class="text-xs font-mono text-base-content/60">{{ edu.period }}</span>
              </div>
              <p class="text-xs text-primary font-medium">{{ edu.subtitle }}</p>
              <p v-if="edu.degree" class="text-xs text-base-content/70">{{ edu.degree }}</p>
            </div>
          </div>
        </section>

        <!-- Technical Skills & Languages -->
        <section class="space-y-4">
          <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2">
            <Icon icon="lucide:cpu" class="w-4 h-4" />
            Technical Skills & Additional Information
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="pdf-block space-y-3">
              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  Software & Web Engineering
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="skill in cv.technicalSkills.software"
                    :key="skill"
                    class="badge badge-sm badge-outline font-mono"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>

              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  Languages
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="lang in cv.languages"
                    :key="lang"
                    class="badge badge-sm badge-primary"
                  >
                    {{ lang }}
                  </span>
                </div>
              </div>
            </div>

            <div class="pdf-block space-y-3">
              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  Networking & Infrastructure
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="skill in cv.technicalSkills.networking"
                    :key="skill"
                    class="badge badge-sm badge-ghost"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>

              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  IT Operations & Management
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="skill in cv.technicalSkills.operations"
                    :key="skill"
                    class="badge badge-sm badge-ghost"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';
import { storeToRefs } from 'pinia';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { Icon } from '@iconify/vue';
import { useCvStore } from '../stores/cvStore';

const cvStore = useCvStore();
const { cv } = storeToRefs(cvStore);

const cvRef = ref(null);
const isExporting = ref(false);

const downloadPdf = async () => {
  const el = cvRef.value;
  if (!el || isExporting.value) return;

  isExporting.value = true;

  const prevStyle = {
    width: el.style.width,
    maxWidth: el.style.maxWidth,
    minWidth: el.style.minWidth,
  };

  // Lock to A4 desktop width (~210mm at 96dpi = 794px) for consistent scaling on mobile & desktop
  el.classList.add('pdf-exporting');
  el.style.width = '794px';
  el.style.minWidth = '794px';
  el.style.maxWidth = '794px';

  await nextTick();

  try {
    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      width: 794,
      windowWidth: 1024,
      scrollX: 0,
      scrollY: 0,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    const pdf = new jsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    });

    const margin = 8; // mm
    const printableWidth = pdf.internal.pageSize.getWidth() - margin * 2;
    const printableHeight = pdf.internal.pageSize.getHeight() - margin * 2;

    // Fit to full width first, then shrink proportionally if taller than 1 A4 page
    let imgWidth = printableWidth;
    let imgHeight = (canvas.height * imgWidth) / canvas.width;

    if (imgHeight > printableHeight) {
      const fitRatio = printableHeight / imgHeight;
      imgHeight = printableHeight;
      imgWidth = imgWidth * fitRatio;
    }

    // Center horizontally if scaled down slightly
    const xOffset = margin + (printableWidth - imgWidth) / 2;

    pdf.addImage(imgData, 'JPEG', xOffset, margin, imgWidth, imgHeight);
    pdf.save(cv.value.pdfFilename);
  } finally {
    el.classList.remove('pdf-exporting');
    el.style.width = prevStyle.width;
    el.style.minWidth = prevStyle.minWidth;
    el.style.maxWidth = prevStyle.maxWidth;
    isExporting.value = false;
  }
};
</script>

<style scoped>
/* Remove outer card frame while keeping inner divider & timeline lines */
.pdf-exporting {
  border: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  background-color: #ffffff !important;
  color: #111827 !important;
  padding: 12px 20px !important;
  gap: 14px !important;
}

.pdf-exporting :deep(*) {
  box-shadow: none !important;
}

.pdf-exporting :deep(.card),
.pdf-exporting :deep(.rounded-3xl),
.pdf-exporting :deep(.rounded-2xl),
.pdf-exporting :deep(.rounded-xl),
.pdf-exporting :deep(.rounded-lg) {
  border-radius: 0 !important;
}

/* Keep divider and timeline lines visible */
.pdf-exporting :deep(.border-b) {
  border-bottom: 1px solid #cbd5e1 !important;
  padding-bottom: 10px !important;
}

.pdf-exporting :deep(.border-l-2) {
  border-left: 2px solid #94a3b8 !important;
}

.pdf-exporting :deep(.border-primary\/30) {
  border-left-color: #2563eb !important;
}

.pdf-exporting :deep(.border) {
  border: 1px solid #e2e8f0 !important;
}

/* Tighten vertical spacing slightly so a 1-page A4 fit stays crisp and readable */
.pdf-exporting :deep(section) {
  gap: 8px !important;
}

.pdf-exporting :deep(.space-y-8) > :not([hidden]) ~ :not([hidden]) {
  margin-top: 12px !important;
}

.pdf-exporting :deep(.space-y-6) > :not([hidden]) ~ :not([hidden]) {
  margin-top: 10px !important;
}

.pdf-exporting :deep(.space-y-4) > :not([hidden]) ~ :not([hidden]) {
  margin-top: 8px !important;
}

.pdf-exporting :deep(.space-y-1\.5) > :not([hidden]) ~ :not([hidden]) {
  margin-top: 2px !important;
}
</style>