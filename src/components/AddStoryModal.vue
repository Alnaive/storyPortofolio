<template>
  <dialog class="modal modal-bottom sm:modal-middle" :class="{ 'modal-open': store.isAddModalOpen }">
    <div class="modal-box max-w-xl bg-base-100 border border-base-300 shadow-2xl rounded-3xl p-6 sm:p-8">
      <!-- Modal Header -->
      <div class="flex items-center justify-between pb-4 border-b border-base-200">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Icon icon="lucide:pen-tool" class="w-4 h-4" />
          </div>
          <div>
            <h3 class="font-bold text-lg text-base-content font-serif">Add New Story Chapter</h3>
            <p class="text-xs text-base-content/60">Capture a milestone for your 3D book archive</p>
          </div>
        </div>
        <button class="btn btn-sm btn-circle btn-ghost" @click="store.isAddModalOpen = false">
          <Icon icon="lucide:x" class="w-4 h-4" />
        </button>
      </div>

      <!-- Form Fields -->
      <form @submit.prevent="handleSubmit" class="space-y-4 pt-4">
        <!-- Title and Year -->
        <div class="grid grid-cols-3 gap-3">
          <div class="col-span-2 form-control">
            <label class="label py-1">
              <span class="label-text text-xs font-semibold">Chapter Title *</span>
            </label>
            <input
              v-model="form.title"
              type="text"
              required
              placeholder="e.g., The Launch of My First Studio"
              class="input input-sm input-bordered rounded-xl focus:outline-primary w-full"
            />
          </div>

          <div class="form-control">
            <label class="label py-1">
              <span class="label-text text-xs font-semibold">Year *</span>
            </label>
            <input
              v-model="form.year"
              type="text"
              required
              placeholder="2026"
              class="input input-sm input-bordered rounded-xl focus:outline-primary w-full"
            />
          </div>
        </div>

        <!-- Subtitle -->
        <div class="form-control">
          <label class="label py-1">
            <span class="label-text text-xs font-semibold">Subtitle / Essence *</span>
          </label>
          <input
            v-model="form.subtitle"
            type="text"
            required
            placeholder="A single line describing the turning point"
            class="input input-sm input-bordered rounded-xl focus:outline-primary w-full"
          />
        </div>

        <!-- Category and Date -->
        <div class="grid grid-cols-2 gap-3">
          <div class="form-control">
            <label class="label py-1">
              <span class="label-text text-xs font-semibold">Category</span>
            </label>
            <select v-model="form.category" class="select select-sm select-bordered rounded-xl w-full">
              <option value="origins">Origins</option>
              <option value="breakthroughs">Breakthroughs</option>
              <option value="tech-odyssey">Tech Odyssey</option>
              <option value="current-era">Current Era</option>
              <option value="future-visions">Future Visions</option>
            </select>
          </div>

          <div class="form-control">
            <label class="label py-1">
              <span class="label-text text-xs font-semibold">Date Text</span>
            </label>
            <input
              v-model="form.date"
              type="text"
              placeholder="e.g. Summer 2026"
              class="input input-sm input-bordered rounded-xl focus:outline-primary w-full"
            />
          </div>
        </div>

        <!-- Summary -->
        <div class="form-control">
          <label class="label py-1">
            <span class="label-text text-xs font-semibold">Card Summary (shown on 3D card) *</span>
          </label>
          <textarea
            v-model="form.summary"
            required
            rows="2"
            placeholder="Brief overview of what took place..."
            class="textarea textarea-sm textarea-bordered rounded-xl focus:outline-primary w-full"
          />
        </div>

        <!-- Full Story -->
        <div class="form-control">
          <label class="label py-1">
            <span class="label-text text-xs font-semibold">Manuscript Essay (shown in the Book) *</span>
          </label>
          <textarea
            v-model="form.fullStory"
            required
            rows="4"
            placeholder="The full story, insights, emotional obstacles, and reflections..."
            class="textarea textarea-sm textarea-bordered rounded-xl focus:outline-primary w-full"
          />
        </div>

        <!-- Tags and Location -->
        <div class="grid grid-cols-2 gap-3">
          <div class="form-control">
            <label class="label py-1">
              <span class="label-text text-xs font-semibold">Tags (comma-separated)</span>
            </label>
            <input
              v-model="tagsInput"
              type="text"
              placeholder="Vue, Design, Milestone"
              class="input input-sm input-bordered rounded-xl focus:outline-primary w-full"
            />
          </div>

          <div class="form-control">
            <label class="label py-1">
              <span class="label-text text-xs font-semibold">Location (Optional)</span>
            </label>
            <input
              v-model="form.location"
              type="text"
              placeholder="Tokyo, Japan"
              class="input input-sm input-bordered rounded-xl focus:outline-primary w-full"
            />
          </div>
        </div>

        <!-- Cover Image URL -->
        <div class="form-control">
          <label class="label py-1">
            <span class="label-text text-xs font-semibold">Cover Image URL (Direct or Unsplash)</span>
          </label>
          <input
            v-model="form.image"
            type="url"
            placeholder="https://images.unsplash.com/..."
            class="input input-sm input-bordered rounded-xl focus:outline-primary w-full"
          />
        </div>

        <!-- Submit Buttons -->
        <div class="modal-action pt-2 flex items-center justify-end gap-2">
          <button
            type="button"
            class="btn btn-sm btn-ghost"
            @click="store.isAddModalOpen = false"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="btn btn-sm btn-primary gap-1 shadow-md"
          >
            <Icon icon="lucide:check" class="w-4 h-4" />
            Inscribe Chapter
          </button>
        </div>
      </form>
    </div>
    <form method="dialog" class="modal-backdrop">
      <button @click="store.isAddModalOpen = false">close</button>
    </form>
  </dialog>
</template>

<script setup>
import { ref, reactive, watch, onUnmounted } from 'vue';
import { Icon } from '@iconify/vue';
import { useStoryStore } from '../stores/storyStore';
import { useStoryBookStore } from '../stores/storyBookStore';

const store = useStoryStore();
const storyBookStore = useStoryBookStore();

// Lock scroll when modal is open
let scrollY = 0;
const lockBodyScroll = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (storyBookStore.isBookModalOpen) return; // book modal already has lock
  scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollY}px`;
  document.body.style.left = '0';
  document.body.style.right = '0';
  document.body.style.width = '100%';
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
};

const unlockBodyScroll = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (storyBookStore.isBookModalOpen) return; // don't unlock if book is open
  const savedY = scrollY;
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.left = '';
  document.body.style.right = '';
  document.body.style.width = '';
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
  window.scrollTo(0, savedY);
};

watch(
  () => store.isAddModalOpen,
  (isOpen) => {
    if (isOpen) {
      lockBodyScroll();
    } else {
      unlockBodyScroll();
    }
  }
);

onUnmounted(() => {
  unlockBodyScroll();
});

const tagsInput = ref('Growth, Passion, Architecture');

const form = reactive({
  title: '',
  subtitle: '',
  year: '2026',
  date: 'Autumn 2026',
  category: 'current-era',
  summary: '',
  fullStory: '',
  location: '',
  image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
  icon: 'lucide:sparkles',
  highlightQuote: ''
});

const handleSubmit = () => {
  const tags = tagsInput.value
    .split(',')
    .map(t => t.trim())
    .filter(Boolean);

  store.addNewMilestone({
    title: form.title,
    subtitle: form.subtitle,
    year: form.year,
    date: form.date,
    category: form.category,
    summary: form.summary,
    fullStory: form.fullStory,
    location: form.location || undefined,
    image: form.image || undefined,
    icon: form.icon || 'lucide:sparkles',
    tags: tags.length > 0 ? tags : ['Personal Story'],
    featured: false
  });

  form.title = '';
  form.subtitle = '';
  form.summary = '';
  form.fullStory = '';
};
</script>
