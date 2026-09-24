import { defineStore } from "pinia";
import { ref, computed } from "vue";

const INITIAL_PROFILE = {
  name: "Muhammad Fery Perdana",
  title: "IT Infrastructure Specialist & Generalist",
  tagline:
    "Experienced IT Generalist specializing in web development, IT infrastructure, planning & budgeting, project management, and hardware maintenance.",
  location: "Samarinda, Kalimantan Timur, Indonesia",
  avatarUrl:
    "https://feryperdana.vercel.app/assets/20250127_195259.f2a3f73d.jpg",
  bio: "An experienced IT Generalist with a broad and versatile skill set, specializing in web development, IT infrastructure, planning & budgeting, project management, and PC hardware maintenance. My ability to quickly adapt and effectively manage a wide range of technical responsibilities allows me to provide comprehensive support across various IT domains, ensuring operational efficiency and reliability.",
  statusMessage:
    "Managing IT Infrastructure, Shipyard/Building Systems & AIS at PT. Pancaran Samudra Shipyard.",
  availableForWork: true,
  socials: [
    {
      platform: "Website",
      icon: "lucide:globe",
      url: "https://www.feryperdana.vercel.app",
    },
    {
      platform: "Email",
      icon: "line-md:email",
      url: "mailto:feryperdana@outlook.com",
    },
    // {
    //   platform: "Phone",
    //   icon: "lucide:phone",
    //   url: "tel:081242397622",
    // },
  ],
  lifeStats: [
    {
      label: "Years in Tech",
      value: "8+",
      sublabel: "Across Systems & Network",
      icon: "lucide:cpu",
    },
    {
      label: "Academic Degree",
      value: "S1",
      sublabel: "Information System",
      icon: "lucide:graduation-cap",
    },
    {
      label: "Industry Roles",
      value: "4",
      sublabel: "Key Professional Positions",
      icon: "lucide:briefcase",
    },
    {
      label: "Career Chapters",
      value: "6",
      sublabel: "Milestones & Achievements",
      icon: "lucide:layers",
    },
  ],
};

const INITIAL_MILESTONES = [
  {
    id: "story-1",
    chapterNum: 1,
    romanNumeral: "I",
    year: "2025 - Present",
    date: "2025 - Present",
    title: "IT Infrastructure Specialist",
    subtitle: "PT. Pancaran Samudra Shipyard (Pancaran Group)",
    category: "current-era",
    summary:
      "Leading shipyard & vessel IT infrastructure, Mikrotik routing, AIS setup, planning & budgeting, and CCTV systems.",
    fullStory:
      "Directing shipyard and maritime network infrastructure operations:\n\n• **Infrastructure & Budgeting:** Responsible for planning & budgeting IT infrastructure projects and complete server room installations.\n• **Maritime & Vessel Tech:** Configured Automatic Identification Systems (AIS) and deployed CCTV & internet networks across both onshore buildings and ships.\n• **Network Control & Support:** Managed MikroTik internet traffic control, asset management control, and hardware maintenance for PCs, laptops, and printers.",
    icon: "lucide:ship",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    tags: [
      "Pancaran Group",
      "Shipyard IT",
      "AIS Config",
      "MikroTik",
      "Planning & Budgeting",
      "CCTV Ship Installation",
    ],
    metrics: [
      { label: "Domain", value: "Shipyard & Maritime IT" },
      { label: "Status", value: "Active / Present" },
    ],
    highlightQuote:
      "Navigating complex technical deployments from land to sea.",
    location: "Samarinda, Kalimantan Timur",
    reactions: 145,
    featured: true,
  },
  {
    id: "story-2",
    chapterNum: 2,
    romanNumeral: "II",
    year: "2023 - 2025",
    date: "2023 - 2025",
    title: "IT Technician",
    subtitle: "PT. Perindustrian Sawit Synergi (KLK Group)",
    category: "current-era",
    summary:
      "Managed server room construction, networking, wireless topologies, CCTV, and equipment procurement.",
    fullStory:
      "Managed hardware and infrastructure operations across palm oil industrial sites:\n\n• **Infrastructure & Server Room:** Designed server room setups with vendors, LAN cabling, access control doors, CCTV, and internet configurations using MikroTik and Ubiquiti (PTP/PMTP).\n• **Operations & Hardware:** Handled IT asset management, procurement, PC/laptop/printer maintenance, and drone fleet support.\n• **Corporate Social Responsibility:** Served as Publication lead for CSR initiatives.",
    icon: "lucide:server",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    tags: [
      "MikroTik",
      "Ubiquiti",
      "PTP/PMTP",
      "Server Room",
      "CCTV",
      "KLK Group",
      "Drone",
    ],
    metrics: [
      { label: "Wireless", value: "PTP / PMTP" },
      { label: "Role", value: "IT Technician" },
    ],
    highlightQuote:
      "Reliable field infrastructure is the backbone of industrial success.",
    location: "Kalimantan Timur",
    reactions: 110,
    featured: true,
  },
  {
    id: "story-3",
    chapterNum: 3,
    romanNumeral: "III",
    year: "2021 - 2023",
    date: "2021 - 2023",
    title: "Content Creator & Web Developer",
    subtitle: "Regnbue",
    category: "breakthroughs",
    summary:
      "Created web apps for character builds (Genshin Impact & Honkai Star Rail) using Vue.js and Laravel.",
    fullStory:
      "Produced content and built web applications on the Regnbue platform. Engineered custom gaming utility dashboards and character build tools utilizing Vue.js, Laravel, and TailwindCSS.",
    icon: "lucide:layout",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
    tags: ["Vue.js", "Laravel", "TailwindCSS", "Regnbue", "Content Creator"],
    metrics: [
      { label: "Web Stack", value: "Vue.js & Laravel" },
      { label: "Focus", value: "Web Apps & Content" },
    ],
    highlightQuote:
      "Combining modern frontend frameworks with web user experiences.",
    location: "Indonesia",
    reactions: 64,
    featured: true,
  },
  {
    id: "story-4",
    chapterNum: 4,
    romanNumeral: "IV",
    year: "2018 - 2022",
    date: "2018 - 2022",
    title: "Bachelor's Degree in Information Systems",
    subtitle: "Mulia University (Global Technopreneur Campus)",
    category: "origins",
    summary:
      "Graduated with an S1 in Information Systems, combining software engineering with business process optimization.",
    fullStory:
      "Completed undergraduate studies at Mulia University Samarinda. Deepened domain knowledge in system analysis, database management (MySQL, MongoDB), project planning, and enterprise architecture.",
    icon: "lucide:graduation-cap",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
    tags: [
      "Information Systems",
      "S1 Degree",
      "Mulia University",
      "System Analysis",
    ],
    metrics: [
      { label: "Degree", value: "S1 Info Systems" },
      { label: "Period", value: "2018 - 2022" },
    ],
    highlightQuote:
      "Bridging the gap between technological capabilities and business goals.",
    location: "Samarinda, Kalimantan Timur",
    reactions: 52,
    featured: false,
  },
  {
    id: "story-5",
    chapterNum: 5,
    romanNumeral: "V",
    year: "2017",
    date: "2017",
    title: "Software Engineer Internship",
    subtitle: "Bawaslu Kaltim / Bawaslu Samarinda",
    category: "breakthroughs",
    summary:
      "Developed a simple CRUD landing page application using PHP and Bootstrap.",
    fullStory:
      "Completed a software engineering internship at Bawaslu Samarinda. Designed and implemented a responsive web page with dynamic database CRUD capabilities using PHP and Bootstrap.",
    icon: "lucide:globe",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    tags: ["PHP", "Bootstrap", "Web Dev", "CRUD", "Internship"],
    metrics: [
      { label: "Tech Stack", value: "PHP & Bootstrap" },
      { label: "Role", value: "Software Engineer" },
    ],
    highlightQuote:
      "First hands-on experience delivering full-stack web solutions in a government setting.",
    location: "Samarinda, Kalimantan Timur",
    reactions: 28,
    featured: false,
  },
  {
    id: "story-6",
    chapterNum: 6,
    romanNumeral: "VI",
    year: "2015 - 2018",
    date: "2015 - 2018",
    title: "Vocational Education in Software Engineering",
    subtitle: "Vocational High School TI Airlangga",
    category: "origins",
    summary:
      "Studied core Software Engineering principles, developing programming fundamentals and technical problem-solving.",
    fullStory:
      "Built the baseline technical skill set in software engineering at SMK TI Airlangga Samarinda. Focused on logic, programming syntax, hardware basics, and computational mechanics.",
    icon: "lucide:code-2",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80",
    tags: [
      "Software Engineering",
      "SMK TI Airlangga",
      "Samarinda",
      "Education",
    ],
    metrics: [
      { label: "Major", value: "Software Eng." },
      { label: "Period", value: "2015 - 2018" },
    ],
    highlightQuote:
      "Solid engineering fundamentals pave the way for cross-domain mastery.",
    location: "Samarinda, Kalimantan Timur",
    reactions: 15,
    featured: false,
  },
];

const SKILLS_LIST = [
  {
    name: "Fullstack Web Development (Laravel, Vue.js, Express, PHP)",
    level: 92,
    category: "Development",
    icon: "line-md:code-twotone",
    experience: "5+ yrs",
  },
  {
    name: "IT Infrastructure & Networking (MikroTik, Ubiquiti PTP/PMTP, LAN)",
    level: 96,
    category: "Infrastructure",
    icon: "lucide:network",
    experience: "4+ yrs",
  },
  {
    name: "Maritime & Vessel Tech (AIS Config, Ship & Building CCTV)",
    level: 90,
    category: "Specialized Systems",
    icon: "lucide:ship",
    experience: "2+ yrs",
  },
  {
    name: "Planning, Budgeting & IT Project Management",
    level: 88,
    category: "Management",
    icon: "lucide:calculator",
    experience: "3+ yrs",
  },
  {
    name: "PC, Laptop, Printer & Server Hardware Maintenance",
    level: 95,
    category: "Hardware",
    icon: "lucide:hard-drive",
    experience: "6+ yrs",
  },
  {
    name: "Photography & Drone Piloting",
    level: 85,
    category: "Creative Media",
    icon: "lucide:camera",
    experience: "3+ yrs",
  },
];

export const DAISY_THEMES = [
  {
    id: "cupcake",
    name: "Cupcake (Warm Light)",
    icon: "lucide:sun",
    isDark: false,
  },
  {
    id: "synthwave",
    name: "Synthwave (Neon Cyber)",
    icon: "lucide:disc",
    isDark: true,
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk (High Voltage)",
    icon: "lucide:zap",
    isDark: false,
  },
  {
    id: "forest",
    name: "Forest (Deep Earth)",
    icon: "lucide:trees",
    isDark: true,
  },
  {
    id: "luxury",
    name: "Luxury (Gold & Obsidian)",
    icon: "lucide:crown",
    isDark: true,
  },
  {
    id: "retro",
    name: "Retro (Vintage Ochre)",
    icon: "lucide:cassette-tape",
    isDark: false,
  },
  {
    id: "dracula",
    name: "Dracula (Vampiric Violet)",
    icon: "lucide:moon",
    isDark: true,
  },
  {
    id: "emerald",
    name: "Emerald (Clean Crisp)",
    icon: "lucide:gem",
    isDark: false,
  },
  {
    id: "coffee",
    name: "Coffee (Rich Espresso)",
    icon: "lucide:coffee",
    isDark: true,
  },
  {
    id: "night",
    name: "Night (Starlit Navy)",
    icon: "lucide:sparkle",
    isDark: true,
  },
];

export const useStoryStore = defineStore("story", () => {
  const profile = ref(INITIAL_PROFILE);
  const skills = ref(SKILLS_LIST);

  const storedMilestones = localStorage.getItem("chronicle_milestones");
  const milestones = ref(
    storedMilestones ? JSON.parse(storedMilestones) : INITIAL_MILESTONES,
  );

  const activeCategory = ref("all");
  const searchQuery = ref("");
  const viewMode = ref("3d-grid"); // '3d-grid' | 'timeline' | 'reader'
  const selectedMilestoneId = ref(null);
  const isAddModalOpen = ref(false);

  // Book Modal Page Navigation (Left page / Right page, flipping)
  const isBookModalOpen = ref(false);

  // 3D Card Settings
  const tiltIntensity = ref("balanced");
  const enableGlare = ref(true);
  const enableSoundEffects = ref(true);

  // DaisyUI Theme
  const currentTheme = ref(localStorage.getItem("daisyui_theme") || "cupcake");

  const setTheme = (theme) => {
    currentTheme.value = theme;
    localStorage.setItem("daisyui_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  };

  // Sound generator
  let audioCtx = null;
  const playTactileSound = (type) => {
    if (!enableSoundEffects.value) return;
    try {
      if (!audioCtx) {
        const AudioContextClass =
          window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === "page-turn") {
        // Authentic soft parchment swoosh
        try {
          const bufferSize = Math.floor(audioCtx.sampleRate * 0.22);
          const buffer = audioCtx.createBuffer(
            1,
            bufferSize,
            audioCtx.sampleRate,
          );
          const output = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            const decay = Math.exp(-i / (audioCtx.sampleRate * 0.06));
            output[i] = (Math.random() * 2 - 1) * decay;
          }
          const whiteNoise = audioCtx.createBufferSource();
          whiteNoise.buffer = buffer;

          const filter = audioCtx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(650, now);
          filter.frequency.exponentialRampToValueAtTime(1200, now + 0.14);
          filter.Q.setValueAtTime(1.5, now);

          const noiseGain = audioCtx.createGain();
          noiseGain.gain.setValueAtTime(0.09, now);
          noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

          whiteNoise.connect(filter);
          filter.connect(noiseGain);
          noiseGain.connect(audioCtx.destination);
          whiteNoise.start(now);
        } catch {
          // Fallback if buffer creation fails
          osc.type = "sine";
          osc.frequency.setValueAtTime(260, now);
          osc.frequency.exponentialRampToValueAtTime(420, now + 0.15);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.linearRampToValueAtTime(0.001, now + 0.15);
          osc.start(now);
          osc.stop(now + 0.15);
        }
      } else if (type === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === "chime") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.08);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === "card-tilt") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(280, now + 0.04);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      }
    } catch {
      // Audio safety
    }
  };

  const filteredMilestones = computed(() => {
    return milestones.value.filter((item) => {
      const matchesCategory =
        activeCategory.value === "all" ||
        item.category === activeCategory.value;
      const query = searchQuery.value.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query)) ||
        item.year.includes(query);
      return matchesCategory && matchesSearch;
    });
  });

  const selectedMilestone = computed(() => {
    if (!selectedMilestoneId.value) return null;
    return (
      milestones.value.find((m) => m.id === selectedMilestoneId.value) || null
    );
  });

  const selectedMilestoneIndex = computed(() => {
    return milestones.value.findIndex(
      (m) => m.id === selectedMilestoneId.value,
    );
  });

  const totalReactions = computed(() => {
    return milestones.value.reduce((sum, item) => sum + item.reactions, 0);
  });

  const maxTiltAngle = computed(() => {
    switch (tiltIntensity.value) {
      case "subtle":
        return 10;
      case "balanced":
        return 22;
      case "dramatic":
        return 35;
      default:
        return 22;
    }
  });

  const openMilestoneDetail = (id) => {
    selectedMilestoneId.value = id;
    isBookModalOpen.value = true;
    playTactileSound("page-turn");
  };

  const closeMilestoneDetail = () => {
    selectedMilestoneId.value = null;
    isBookModalOpen.value = false;
  };

  const nextChapter = () => {
    const idx = selectedMilestoneIndex.value;
    if (idx !== -1 && idx < milestones.value.length - 1) {
      selectedMilestoneId.value = milestones.value[idx + 1].id;
      playTactileSound("page-turn");
    }
  };

  const prevChapter = () => {
    const idx = selectedMilestoneIndex.value;
    if (idx > 0) {
      selectedMilestoneId.value = milestones.value[idx - 1].id;
      playTactileSound("page-turn");
    }
  };

  const addReaction = (id) => {
    const item = milestones.value.find((m) => m.id === id);
    if (item) {
      item.reactions += 1;
      playTactileSound("pop");
      saveMilestones();
    }
  };

  const addNewMilestone = (newMilestone) => {
    const count = milestones.value.length + 1;
    const created = {
      ...newMilestone,
      id: `story-${Date.now()}`,
      chapterNum: count,
      romanNumeral: String(count),
      reactions: 1,
    };
    milestones.value.unshift(created);
    saveMilestones();
    playTactileSound("chime");
    isAddModalOpen.value = false;
  };

  const deleteMilestone = (id) => {
    milestones.value = milestones.value.filter((m) => m.id !== id);
    if (selectedMilestoneId.value === id) {
      closeMilestoneDetail();
    }
    saveMilestones();
  };

  const resetDefaultStories = () => {
    milestones.value = JSON.parse(JSON.stringify(INITIAL_MILESTONES));
    saveMilestones();
    playTactileSound("chime");
  };

  const saveMilestones = () => {
    try {
      localStorage.setItem(
        "chronicle_milestones",
        JSON.stringify(milestones.value),
      );
    } catch {
      // Ignore storage errors
    }
  };

  return {
    profile,
    skills,
    milestones,
    filteredMilestones,
    activeCategory,
    searchQuery,
    viewMode,
    selectedMilestoneId,
    selectedMilestone,
    selectedMilestoneIndex,
    isAddModalOpen,
    isBookModalOpen,
    tiltIntensity,
    maxTiltAngle,
    enableGlare,
    enableSoundEffects,
    currentTheme,
    totalReactions,
    setTheme,
    playTactileSound,
    openMilestoneDetail,
    closeMilestoneDetail,
    nextChapter,
    prevChapter,
    addReaction,
    addNewMilestone,
    deleteMilestone,
    resetDefaultStories,
  };
});
