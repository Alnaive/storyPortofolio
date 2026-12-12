import { defineStore } from "pinia";
import { ref } from "vue";

const INITIAL_CV = {
  pdfFilename: "Muhammad-Fery-Perdana-CV.pdf",
  header: {
    name: "MUHAMMAD FERY PERDANA",
    title: "IT Generalist",
    location: "Samarinda, Kalimantan Timur",
    phone: "081242397622",
    email: "feryperdana@outlook.com",
    website: {
      label: "feryperdana.vercel.app",
      url: "https://feryperdana.vercel.app",
    },
  },
  summary:
    "IT Generalist with experience in IT infrastructure, web application development, networking, hardware support, and IT project management. Experienced in deploying server rooms, network and CCTV infrastructure, developing internal business applications, managing IT assets, and supporting day-to-day IT operations. Strong hands-on background across both infrastructure and software environments.",
  experiences: [
    {
      id: "exp-1",
      role: "IT Infrastructure Specialist",
      company: "PT. Pancaran Samudra Shipyard (Pancaran Group)",
      period: "2025 – Present",
      isCurrent: true,
      highlights: [
        "Planned and implemented IT infrastructure projects, including server room deployment and network infrastructure.",
        "Developed internal Attendance, Asset Management, and IT Helpdesk systems to support operational and administrative processes.",
        "Installed and configured CCTV and internet infrastructure across buildings and vessels.",
        "Performed installation, troubleshooting, and maintenance of PCs, laptops, printers, and other IT equipment.",
        "Managed IT assets and supported procurement of hardware and network equipment.",
        "Supported IT infrastructure planning and budgeting for ongoing projects.",
      ],
    },
    {
      id: "exp-2",
      role: "IT Technician",
      company: "PT. Perindustrian Sawit Synergi (KLK Group)",
      period: "2023 – 2025",
      isCurrent: false,
      highlights: [
        "Managed IT infrastructure projects and coordinated with external vendors for server room planning and deployment.",
        "Installed and configured LAN cabling, access control systems, and internet/network infrastructure using Ubiquiti and MikroTik equipment.",
        "Managed IT assets and supported procurement of hardware and network equipment.",
        "Performed installation, troubleshooting, and maintenance of PCs, laptops, printers, and drones.",
      ],
    },
    {
      id: "exp-3",
      role: "Software Engineer Intern",
      company: "Bawaslu Kaltim",
      period: "2017",
      isCurrent: false,
      highlights: [
        "Developed a CRUD-based landing page application using PHP and Bootstrap during an internship at Bawaslu Samarinda.",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "Mulia University",
      period: "2018 – 2022",
      subtitle: "Global Technopreneur Campus",
      degree: "Bachelor of Information Systems",
    },
    {
      id: "edu-2",
      institution: "Vocational High School TI Airlangga",
      period: "2015 – 2018",
      subtitle: "Software Engineering",
      degree: null,
    },
  ],
  technicalSkills: {
    software: [
      "JavaScript",
      "Express.js",
      "Vue.js",
      "Tailwind CSS",
      "MySQL",
      "MongoDB",
    ],
    networking: [
      "LAN Installation",
      "Router Config",
      "Ruijie",
      "MikroTik",
      "Ubiquiti",
      "PTP / PMTP",
    ],
    operations: [
      "PC / Laptop / Printer Maintenance",
      "CCTV Configuration",
      "Asset Management",
      "IT Project Management",
    ],
  },
  languages: ["Bahasa Indonesia", "English", "Melayu"],
};

export const useCvStore = defineStore("cv", () => {
  const cv = ref(INITIAL_CV);

  return {
    cv,
  };
});
