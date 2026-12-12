import { defineStore } from "pinia";
import { ref } from "vue";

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

export const ALL_DAISY_THEME_NAMES = [
  "light",
  "dark",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "halloween",
  "garden",
  "forest",
  "aqua",
  "lofi",
  "pastel",
  "fantasy",
  "wireframe",
  "black",
  "luxury",
  "dracula",
  "cmyk",
  "autumn",
  "business",
  "acid",
  "lemonade",
  "night",
  "coffee",
  "winter",
  "dim",
  "nord",
  "sunset",
  "caramellatte",
  "abyss",
  "silk",
];

export const useThemeStore = defineStore("theme", () => {
  const savedTheme = localStorage.getItem("theme");
  const initialTheme =
    savedTheme && ALL_DAISY_THEME_NAMES.includes(savedTheme)
      ? savedTheme
      : "light";

  const themes = ref(ALL_DAISY_THEME_NAMES);
  const currentTheme = ref(initialTheme);

  const setTheme = (theme) => {
    const resolvedTheme = ALL_DAISY_THEME_NAMES.includes(theme)
      ? theme
      : "light";
    currentTheme.value = resolvedTheme;
    localStorage.setItem("theme", resolvedTheme);
    document.documentElement.setAttribute("data-theme", resolvedTheme);
  };

  return {
    themes,
    currentTheme,
    setTheme,
  };
});
