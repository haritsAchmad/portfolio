import { computed, ref } from "vue";
import { readPreference, savePreference } from "./preferences";

// The inline script in index.html sets data-theme before the first paint and
// reads the same key. No stored value means "follow the device".
export const THEME_KEY = "portfolio_theme";
const THEME_COLORS = { dark: "#0b0f19", light: "#f8fafc" };

const deviceIsLight = window.matchMedia("(prefers-color-scheme: light)");
const validTheme = (value) => (value === "light" || value === "dark" ? value : null);
const deviceTheme = () => (deviceIsLight.matches ? "light" : "dark");

const chosen = ref(validTheme(readPreference(THEME_KEY)));
const theme = ref(chosen.value ?? deviceTheme());

const apply = () => {
  theme.value = chosen.value ?? deviceTheme();
  document.documentElement.dataset.theme = theme.value;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme.value]);
};

apply();
deviceIsLight.addEventListener("change", apply);
window.addEventListener("storage", (event) => {
  if (event.key !== THEME_KEY && event.key !== null) return;
  chosen.value = validTheme(event.newValue);
  apply();
});

// Switching back to what the device already uses forgets the choice, so the
// site follows the device again.
const toggleTheme = () => {
  const next = theme.value === "dark" ? "light" : "dark";
  chosen.value = next === deviceTheme() ? null : next;
  savePreference(THEME_KEY, chosen.value);
  apply();
};

export const useTheme = () => ({ theme: computed(() => theme.value), toggleTheme });
