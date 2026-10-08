<template>
  <div class="min-h-screen bg-base-100 text-base-content py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
      
      <!-- Page Header -->
      <div class="text-center max-w-2xl mx-auto space-y-3">
        <div class="inline-flex items-center gap-1.5 badge badge-primary badge-outline text-xs font-semibold px-3 py-1 uppercase tracking-wider">
          <Icon icon="lucide:folder-git-2" class="w-3.5 h-3.5" />
          Featured Deliverables
        </div>
        <h2 class="text-3xl sm:text-4xl font-black tracking-tight text-base-content font-serif">
          Projects & Infrastructure Systems
        </h2>
        <p class="text-base text-base-content/70">
          A showcase of custom internal applications, server room deployments, and network infrastructure built for real-world operations.
        </p>
      </div>

      <!-- Controls Bar: Filter Tabs & Search Bar -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-base-200">
        
        <!-- Category Filter Tabs -->
        <div class="tabs tabs-boxed bg-base-200/60 p-1 w-full md:w-auto flex overflow-x-auto">
          <button
            v-for="category in categories"
            :key="category"
            class="tab text-xs font-medium transition-all"
            :class="{ 'tab-active font-bold': activeCategory === category }"
            @click="activeCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <!-- Search Bar -->
        <div class="relative w-full md:w-72">
          <Icon icon="lucide:search" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search projects or tech..."
            class="input input-sm input-bordered w-full pl-9 rounded-xl focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <!-- Projects Grid -->
      <div v-if="filteredProjects.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="card bg-base-100 border border-base-300 hover:border-primary/50 shadow-md hover:shadow-xl rounded-2xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
        >
          <!-- Card Header & Badge -->
          <div class="p-6 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <span class="badge badge-sm badge-ghost text-[11px] font-mono uppercase tracking-wider">
                {{ project.category }}
              </span>
              <span class="text-xs font-mono text-base-content/50">
                {{ project.year }}
              </span>
            </div>

            <!-- Title & Description -->
            <div class="space-y-2">
              <h3 class="font-extrabold text-lg text-base-content group-hover:text-primary transition-colors flex items-center justify-between">
                {{ project.title }}
                <Icon
                  v-if="project.link"
                  icon="lucide:arrow-up-right"
                  class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                />
              </h3>
              <p class="text-xs sm:text-sm text-base-content/70 leading-relaxed line-clamp-3">
                {{ project.description }}
              </p>
            </div>

            <!-- Key Highlights List -->
            <ul v-if="project.highlights" class="space-y-1 pt-1">
              <li
                v-for="(highlight, idx) in project.highlights"
                :key="idx"
                class="flex items-start gap-2 text-xs text-base-content/80"
              >
                <Icon icon="lucide:check-circle-2" class="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                <span>{{ highlight }}</span>
              </li>
            </ul>
          </div>

          <!-- Card Footer: Tech Stack Badges & Action Link -->
          <div class="p-6 pt-0 space-y-4">
            <div class="flex flex-wrap gap-1.5 pt-2 border-t border-base-200">
              <span
                v-for="tech in project.tags"
                :key="tech"
                class="badge badge-xs bg-base-200 border-none font-mono text-[10px] py-2 px-2 text-base-content/80"
              >
                {{ tech }}
              </span>
            </div>

            <div v-if="project.link || project.company" class="flex items-center justify-between text-xs pt-2">
              <span class="text-base-content/50 font-medium">
                {{ project.company || 'Personal Project' }}
              </span>
              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noreferrer"
                class="link link-hover text-primary font-semibold flex items-center gap-1"
              >
                View Project
                <Icon icon="lucide:external-link" class="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-16 bg-base-200/30 rounded-3xl border border-dashed border-base-300 space-y-3">
        <Icon icon="lucide:folder-search" class="w-10 h-10 mx-auto text-base-content/40" />
        <h3 class="font-bold text-base text-base-content">No projects match your criteria</h3>
        <p class="text-xs text-base-content/60 max-w-sm mx-auto">
          Try adjusting your search query or selecting a different category filter.
        </p>
        <button @click="resetFilters" class="btn btn-xs btn-outline btn-primary mt-2">
          Reset Filters
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Icon } from '@iconify/vue';

// Filter Categories
const categories = ['All', 'Web Apps', 'Infrastructure', 'Networking'];
const activeCategory = ref('All');
const searchQuery = ref('');

// Portfolio Projects derived from CV experience
const projects = ref([
  {
    id: 1,
    title: 'Internal Attendance & HR Portal',
    category: 'Web Apps',
    year: '2025',
    company: 'PT. Pancaran Samudra Shipyard',
    description: 'Designed and deployed a responsive web-based attendance and employee management portal to streamline daily operational check-ins.',
    highlights: [
      'Built with Vue.js & Tailwind CSS for dynamic UI',
      'Integrated backend API for real-time reporting'
    ],
    tags: ['Vue.js', 'JavaScript', 'Tailwind CSS', 'Express.js', 'MySQL'],
    link: null
  },
  {
    id: 2,
    title: 'IT Asset & Helpdesk Management System',
    category: 'Web Apps',
    year: '2025',
    company: 'PT. Pancaran Samudra Shipyard',
    description: 'Developed a unified portal for tracking IT assets, hardware lifecycle, and internal ticketing requests across shipyard departments.',
    highlights: [
      'Automated hardware inventory tracking',
      'Role-based dashboard for administration and staff'
    ],
    tags: ['Vue.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    link: null
  },
  {
    id: 3,
    title: 'Shipyard & Vessel Network Infrastructure',
    category: 'Infrastructure',
    year: '2025',
    company: 'PT. Pancaran Samudra Shipyard',
    description: 'Planned and installed comprehensive server room configurations, internet links, and CCTV monitoring systems across buildings and maritime vessels.',
    highlights: [
      'Deployed server racks & cabling topology',
      'Multi-vessel CCTV & remote management deployment'
    ],
    tags: ['Server Room', 'CCTV Config', 'Networking', 'Vessel IT'],
    link: null
  },
  {
    id: 4,
    title: 'Enterprise Wireless & Access Control Deployment',
    category: 'Networking',
    year: '2023 – 2025',
    company: 'PT. Perindustrian Sawit Synergi',
    description: 'Engineered site-wide wireless networking infrastructure and secure physical access control systems using Ubiquiti and MikroTik hardware.',
    highlights: [
      'Configured MikroTik routing & traffic management',
      'Integrated Ubiquiti UniFi access points & access control'
    ],
    tags: ['MikroTik', 'Ubiquiti', 'PTP/PMTP', 'Access Control', 'LAN'],
    link: null
  },
  {
    id: 5,
    title: 'Bawaslu CRUD Information Portal',
    category: 'Web Apps',
    year: '2017',
    company: 'Bawaslu Kaltim',
    description: 'Created a public-facing data entry landing page application to assist election information logging during internship.',
    highlights: [
      'Responsive design built with Bootstrap',
      'CRUD database operations'
    ],
    tags: ['PHP', 'Bootstrap', 'MySQL'],
    link: null
  }
]);

// Computed filtering logic
const filteredProjects = computed(() => {
  return projects.value.filter((project) => {
    const matchesCategory =
      activeCategory.value === 'All' || project.category === activeCategory.value;

    const query = searchQuery.value.toLowerCase().trim();
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });
});

const resetFilters = () => {
  activeCategory.value = 'All';
  searchQuery.value = '';
};
</script>