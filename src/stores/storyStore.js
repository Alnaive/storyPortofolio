import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useCard3dStore } from "./card3dStore";
import { useStoryBookStore } from "./storyBookStore";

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
      "Current my job is a handle a IT infrastructure at PT.Pancaran Samudera Shipyard like installing some wifi, cctv in building or ship, it also give me an authority to network management, planning and budgeting",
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

export const useStoryStore = defineStore("story", () => {
  const card3dStore = useCard3dStore();

  const storedMilestones = localStorage.getItem("chronicle_milestones");
  const milestones = ref(
    storedMilestones ? JSON.parse(storedMilestones) : INITIAL_MILESTONES,
  );

  const activeCategory = ref("all");
  const searchQuery = ref("");
  const viewMode = ref("3d-grid"); // '3d-grid' | 'timeline' | 'reader'
  const isAddModalOpen = ref(false);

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

  const totalReactions = computed(() => {
    return milestones.value.reduce((sum, item) => sum + item.reactions, 0);
  });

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

  const addReaction = (id) => {
    const item = milestones.value.find((m) => m.id === id);
    if (item) {
      item.reactions += 1;
      card3dStore.playTactileSound("pop");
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
    card3dStore.playTactileSound("chime");
    isAddModalOpen.value = false;
  };

  const deleteMilestone = (id) => {
    const storyBookStore = useStoryBookStore();
    milestones.value = milestones.value.filter((m) => m.id !== id);
    if (storyBookStore.selectedMilestoneId === id) {
      storyBookStore.closeMilestoneDetail();
    }
    saveMilestones();
  };

  const resetDefaultStories = () => {
    milestones.value = JSON.parse(JSON.stringify(INITIAL_MILESTONES));
    saveMilestones();
    card3dStore.playTactileSound("chime");
  };

  return {
    milestones,
    filteredMilestones,
    activeCategory,
    searchQuery,
    viewMode,
    isAddModalOpen,
    totalReactions,
    addReaction,
    addNewMilestone,
    deleteMilestone,
    resetDefaultStories,
  };
});
