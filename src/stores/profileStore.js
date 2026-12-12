import { defineStore } from "pinia";
import { ref } from "vue";

const INITIAL_PROFILE = {
  name: "Muhammad Fery Perdana",
  title: "IT Generalist",
  tagline:
    "Experienced IT Generalist specializing in web development, IT infrastructure, planning & budgeting, project management, and hardware maintenance.",
  location: "Samarinda, Kalimantan Timur, Indonesia",
  avatarUrl:
    "https://portofolio-git-main-alnaives-projects.vercel.app/assets/20250127_195259.f2a3f73d.jpg",
  bio: "IT Generalist with experience in IT infrastructure, web application development, networking, hardware support, and IT project management. Experienced in deploying server rooms, network and CCTV infrastructure, developing internal business applications, managing IT assets, and supporting day-to-day IT operations. Strong hands-on background across both infrastructure and software environments.",
  statusMessage:
    "Managing IT Infrastructure, Shipyard/Building Systems at PT. Pancaran Samudera Shipyard.",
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
      value: "2",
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

export const useProfileStore = defineStore("profile", () => {
  const profile = ref(INITIAL_PROFILE);

  return {
    profile,
  };
});
