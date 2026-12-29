<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { LOCALES, useI18n } from "../i18n";
import { useCv } from "../useCv";
import ThemeToggle from "./ThemeToggle.vue";

const { locale, setLocale, t } = useI18n();
const { cvUrl, cvFilename } = useCv();

const props = defineProps({
  page: { type: String, default: "home" }
});

const sections = [
  { href: "#hero", key: "nav.home" },
  { href: "#projects", key: "nav.projects" },
  { href: "#services", key: "nav.services" },
  { href: "#about", key: "nav.experience" },
  { href: "#certifications", key: "nav.certifications" },
  { href: "#contact", key: "nav.contact" }
];
// Outside the home page the sections are reached through "/".
const links = props.page === "home"
  ? sections
  : sections.map((link) => link.key === `nav.${props.page}`
    ? { ...link, href: `/${props.page}/`, current: "page" }
    : { ...link, href: `/${link.href}` });

// The mobile menu replaces the links hidden below 960px.
const menuOpen = ref(false);
const menuButton = ref(null);
const mobileQuery = typeof window !== "undefined" ? window.matchMedia("(max-width: 960px)") : null;

const closeMenu = ({ restoreFocus = false } = {}) => {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  if (restoreFocus) nextTick(() => menuButton.value?.focus());
};

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
};

const onKeydown = (event) => {
  if (event.key === "Escape") closeMenu({ restoreFocus: true });
};

const onViewportChange = (event) => {
  if (!event.matches) closeMenu();
};

onMounted(() => {
  document.addEventListener("keydown", onKeydown);
  mobileQuery?.addEventListener("change", onViewportChange);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  mobileQuery?.removeEventListener("change", onViewportChange);
});
</script>

<template>
  <nav class="navbar" :aria-label="t('nav.main')">
    <div class="container nav-container">
      <div class="nav-brand">
        Harits<span class="brand-rest"> Achmad Fauzan</span>
      </div>
      <div class="nav-links">
        <a v-for="link in links" :key="link.href" :href="link.href" :aria-current="link.current" class="nav-link">{{ t(link.key) }}</a>
        <div class="nav-preferences">
          <div class="language-switch" role="group" :aria-label="t('nav.language')">
            <button
              v-for="option in LOCALES"
              :key="option.code"
              type="button"
              :class="{ active: locale === option.code }"
              :aria-pressed="locale === option.code"
              :title="option.name"
              @click="setLocale(option.code)"
            >{{ option.code.toUpperCase() }}</button>
          </div>
          <ThemeToggle />
        </div>
        <a :href="cvUrl" :download="cvFilename" class="btn-cv">{{ t("nav.cv") }}</a>
        <button
          ref="menuButton"
          type="button"
          class="menu-toggle"
          aria-controls="mobile-menu"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? t('nav.menuClose') : t('nav.menuOpen')"
          @click="toggleMenu"
        >
          <span class="menu-icon" :class="{ open: menuOpen }" aria-hidden="true"></span>
        </button>
      </div>
    </div>
    <div v-show="menuOpen" id="mobile-menu" class="mobile-menu">
      <ul class="container mobile-links">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" :aria-current="link.current" class="mobile-link" @click="closeMenu()">{{ t(link.key) }}</a>
        </li>
        <li>
          <a :href="cvUrl" :download="cvFilename" class="mobile-link mobile-cv" @click="closeMenu()">{{ t("nav.cv") }}</a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  border-bottom: 1px solid var(--line);
  background: var(--bg-primary);
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 64px;
}

.nav-brand {
  font-weight: 600;
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 150ms var(--ease);
}

.nav-link[aria-current],
.nav-link:hover {
  color: var(--text-primary);
}

.btn-cv {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 0.875rem;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  font-size: 0.875rem;
  color: var(--text-primary);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 150ms var(--ease);
}

.btn-cv:hover {
  background: var(--bg-hover);
}

.nav-preferences {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.language-switch {
  display: flex;
  height: 36px;
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: 8px;
}

.language-switch button {
  border: 0;
  border-radius: 5px;
  min-width: 32px;
  padding: 0 0.5rem;
  background: transparent;
  color: var(--text-muted);
  font: inherit;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 150ms var(--ease), background-color 150ms var(--ease);
}

.language-switch button:hover {
  color: var(--text-primary);
}

.language-switch button.active {
  color: var(--text-primary);
  background: var(--bg-hover);
}

.menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}

.menu-icon,
.menu-icon::before,
.menu-icon::after {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--text-primary);
  transition: transform 180ms var(--ease), background-color 180ms var(--ease);
}

.menu-icon {
  position: relative;
}

.menu-icon::before,
.menu-icon::after {
  content: "";
  position: absolute;
  left: 0;
}

.menu-icon::before { top: -6px; }
.menu-icon::after { top: 6px; }
.menu-icon.open { background: transparent; }
.menu-icon.open::before { transform: translateY(6px) rotate(45deg); }
.menu-icon.open::after { transform: translateY(-6px) rotate(-45deg); }

.mobile-menu {
  border-top: 1px solid var(--line);
}

.mobile-links {
  list-style: none;
  padding-top: 0.5rem;
  padding-bottom: 0.75rem;
}

.mobile-link {
  display: block;
  padding: 0.75rem 0;
  color: var(--text-secondary);
  text-decoration: none;
  border-bottom: 1px solid var(--line);
}

.mobile-link:hover {
  color: var(--text-primary);
}

.mobile-cv {
  border-bottom: 0;
  color: var(--text-primary);
}

@media (max-width: 1080px) {
  .brand-rest {
    display: none;
  }
}

@media (max-width: 960px) {
  .nav-links {
    gap: 0.75rem;
  }
  .btn-cv {
    display: none; /* The mobile menu and the hero have it. */
  }
  .nav-link {
    display: none;
  }
  .menu-toggle {
    display: inline-flex;
  }
}

@media (min-width: 961px) {
  .mobile-menu {
    display: none !important;
  }
}
</style>
