import { defineStore } from "pinia";
import { ref } from "vue";

const SKILLS_LIST = [
  {
    name: "Fullstack Web Development (Laravel, Vue.js, Express, MySQL)",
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
    name: "Network Management",
    level: 90,
    category: "Network Administrator",
    icon: "lucide:ship",
    experience: "1+ yrs",
  },
  {
    name: "Planning, Budgeting & IT Project Management",
    level: 88,
    category: "Management",
    icon: "lucide:calculator",
    experience: "1+ yrs",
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
    experience: "2+ yrs",
  },
];

export const useSkillsStore = defineStore("skills", () => {
  const skills = ref(SKILLS_LIST);

  return {
    skills,
  };
});
