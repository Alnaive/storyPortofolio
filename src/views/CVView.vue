<template>
  <div class="min-h-screen bg-base-100 text-base-content py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-5xl mx-auto space-y-10">
      
      <!-- Top Action Bar (Hidden during Print) -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-base-200/50 border border-base-300 print:hidden">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-base-content/70">
          <Icon icon="lucide:file-text" class="w-4 h-4 text-primary" />
          Interactive Curriculum Vitae
        </div>
        <div class="flex items-center gap-3">
          <a
            href="mailto:feryperdana@outlook.com"
            class="btn btn-sm btn-ghost gap-2"
          >
            <Icon icon="lucide:mail" class="w-4 h-4" />
            Contact Me
          </a>
          <button
            @click="handlePrint"
            class="btn btn-sm btn-primary gap-2 shadow-md shadow-primary/20"
          >
            <Icon icon="lucide:printer" class="w-4 h-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      <!-- CV Paper Container -->
      <main class="card bg-base-100 border border-base-300 shadow-xl p-6 sm:p-10 lg:p-12 space-y-10 rounded-3xl print:shadow-none print:border-none print:p-0">
        
        <!-- Header Section -->
        <header class="border-b border-base-200 pb-8 space-y-4">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight text-base-content">
                MUHAMMAD FERY PERDANA
              </h1>
              <p class="text-base font-semibold text-primary mt-1">
                IT Infrastructure Specialist & Generalist
              </p>
            </div>

            <div class="flex flex-wrap gap-2 text-xs">
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-base-200 font-medium">
                <Icon icon="lucide:map-pin" class="w-3.5 h-3.5 text-primary" />
                Samarinda, Kalimantan Timur
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-base-200 font-medium">
                <Icon icon="lucide:phone" class="w-3.5 h-3.5 text-primary" />
                081242397622
              </span>
            </div>
          </div>

          <!-- Contact Quick Links -->
          <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm pt-2">
            <a
              href="mailto:feryperdana@outlook.com"
              class="flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors"
            >
              <Icon icon="lucide:mail" class="w-4 h-4 text-primary" />
              feryperdana@outlook.com
            </a>
            <span class="text-base-content/30">•</span>
            <a
              href="https://feryperdana.vercel.app"
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors font-mono"
            >
              <Icon icon="lucide:globe" class="w-4 h-4 text-primary" />
              feryperdana.vercel.app
            </a>
          </div>
        </header>

        <!-- Summary -->
        <section class="space-y-3">
          <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2">
            <Icon icon="lucide:user-check" class="w-4 h-4" />
            Professional Summary
          </h2>
          <p class="text-sm sm:text-base leading-relaxed text-base-content/80">
            IT Generalist with experience in IT infrastructure, web application development, networking, hardware support, and IT project management. Experienced in deploying server rooms, network and CCTV infrastructure, developing internal business applications, managing IT assets, and supporting day-to-day IT operations. Strong hands-on background across both infrastructure and software environments.
          </p>
        </section>

        <!-- Work Experience -->
        <section class="space-y-6">
          <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2">
            <Icon icon="lucide:briefcase" class="w-4 h-4" />
            Work Experience
          </h2>

          <div class="space-y-8">
            <!-- Role 1 -->
            <div class="space-y-2 border-l-2 border-primary/30 pl-4 sm:pl-6 relative">
              <span class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-primary"></span>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 class="font-bold text-base sm:text-lg text-base-content">
                  IT Infrastructure Specialist
                  <span class="text-sm font-normal text-base-content/70">· PT. Pancaran Samudra Shipyard (Pancaran Group)</span>
                </h3>
                <span class="badge badge-sm badge-ghost font-mono text-xs">2025 – Present</span>
              </div>
              <ul class="list-disc list-outside ml-4 text-xs sm:text-sm text-base-content/75 space-y-1.5 pt-1">
                <li>Planned and implemented IT infrastructure projects, including server room deployment and network infrastructure.</li>
                <li>Developed internal Attendance, Asset Management, and IT Helpdesk systems to support operational and administrative processes.</li>
                <li>Installed and configured CCTV and internet infrastructure across buildings and vessels.</li>
                <li>Performed installation, troubleshooting, and maintenance of PCs, laptops, printers, and other IT equipment.</li>
                <li>Supported IT infrastructure planning and budgeting for ongoing projects.</li>
              </ul>
            </div>

            <!-- Role 2 -->
            <div class="space-y-2 border-l-2 border-base-300 pl-4 sm:pl-6 relative">
              <span class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-base-300"></span>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 class="font-bold text-base sm:text-lg text-base-content">
                  IT Technician
                  <span class="text-sm font-normal text-base-content/70">· PT. Perindustrian Sawit Synergi (KLK Group)</span>
                </h3>
                <span class="badge badge-sm badge-ghost font-mono text-xs">2023 – 2025</span>
              </div>
              <ul class="list-disc list-outside ml-4 text-xs sm:text-sm text-base-content/75 space-y-1.5 pt-1">
                <li>Managed IT infrastructure projects and coordinated with external vendors for server room planning and deployment.</li>
                <li>Installed and configured LAN cabling, access control systems, and internet/network infrastructure using Ubiquiti and MikroTik equipment.</li>
                <li>Managed IT assets and supported procurement of hardware and network equipment.</li>
                <li>Performed installation, troubleshooting, and maintenance of PCs, laptops, printers, and drones.</li>
              </ul>
            </div>

            <!-- Role 3 -->
            <div class="space-y-2 border-l-2 border-base-300 pl-4 sm:pl-6 relative">
              <span class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-base-300"></span>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 class="font-bold text-base sm:text-lg text-base-content">
                  Software Engineer Intern
                  <span class="text-sm font-normal text-base-content/70">· Bawaslu Kaltim</span>
                </h3>
                <span class="badge badge-sm badge-ghost font-mono text-xs">2017</span>
              </div>
              <ul class="list-disc list-outside ml-4 text-xs sm:text-sm text-base-content/75 space-y-1 pt-1">
                <li>Developed a CRUD-based landing page application using PHP and Bootstrap during an internship at Bawaslu Samarinda.</li>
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
            <div class="p-4 rounded-2xl bg-base-200/50 border border-base-200 space-y-1">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-sm text-base-content">Mulia University</h3>
                <span class="text-xs font-mono text-base-content/60">2018 – 2022</span>
              </div>
              <p class="text-xs text-primary font-medium">Global Technopreneur Campus</p>
              <p class="text-xs text-base-content/70">Bachelor of Information Systems</p>
            </div>

            <div class="p-4 rounded-2xl bg-base-200/50 border border-base-200 space-y-1">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-sm text-base-content">Vocational High School TI Airlangga</h3>
                <span class="text-xs font-mono text-base-content/60">2015 – 2018</span>
              </div>
              <p class="text-xs text-primary font-medium">Software Engineering</p>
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
            <!-- Web Dev & Database -->
            <div class="space-y-3">
              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  Software & Web Engineering
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span class="badge badge-sm badge-outline font-mono">JavaScript</span>
                  <span class="badge badge-sm badge-outline font-mono">Express.js</span>
                  <span class="badge badge-sm badge-outline font-mono">Vue.js</span>
                  <span class="badge badge-sm badge-outline font-mono">Tailwind CSS</span>
                  <span class="badge badge-sm badge-outline font-mono">MySQL</span>
                  <span class="badge badge-sm badge-outline font-mono">MongoDB</span>
                </div>
              </div>

              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  Languages
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span class="badge badge-sm badge-primary">Bahasa Indonesia</span>
                  <span class="badge badge-sm badge-primary">English</span>
                  <span class="badge badge-sm badge-primary">Melayu</span>
                </div>
              </div>
            </div>

            <!-- Hardware & Network -->
            <div class="space-y-3">
              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  Networking & Infrastructure
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span class="badge badge-sm badge-ghost">LAN Installation</span>
                  <span class="badge badge-sm badge-ghost">Router Config</span>
                  <span class="badge badge-sm badge-ghost">Ruijie</span>
                  <span class="badge badge-sm badge-ghost">MikroTik</span>
                  <span class="badge badge-sm badge-ghost">Ubiquiti</span>
                  <span class="badge badge-sm badge-ghost">PTP / PMTP</span>
                </div>
              </div>

              <div>
                <h3 class="text-xs font-bold text-base-content/70 uppercase tracking-wider mb-2">
                  IT Operations & Management
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  <span class="badge badge-sm badge-ghost">PC / Laptop / Printer Maintenance</span>
                  <span class="badge badge-sm badge-ghost">CCTV Configuration</span>
                  <span class="badge badge-sm badge-ghost">Asset Management</span>
                  <span class="badge badge-sm badge-ghost">IT Project Management</span>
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
import { Icon } from "@iconify/vue";

const handlePrint = () => {
  window.print();
};
</script>

<style scoped>
@media print {
  /* Ensure background colors and layout display cleanly on print/pdf export */
  body {
    background-color: white !important;
    color: black !important;
  }
}
</style>