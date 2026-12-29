<script setup>
import { computed, nextTick, onMounted, ref } from "vue";
import { projects } from "./data/projects";
import Navbar from "./components/Navbar.vue";
import ProjectFilter from "./components/ProjectFilter.vue";
import ProjectGrid from "./components/ProjectGrid.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { useI18n } from "./i18n";

const { t } = useI18n();
const activeFilter = ref("all");
const filtered = computed(() =>
  activeFilter.value === "all" ? projects : projects.filter((project) => project.category === activeFilter.value)
);

// Links such as /projects/#project-7 open at that card.
const showLinkedProject = async () => {
  if (!/^#project-\d+$/.test(window.location.hash)) return;
  activeFilter.value = "all";
  await nextTick();
  const card = document.getElementById(window.location.hash.slice(1));
  card?.querySelector("details")?.setAttribute("open", "");
  card?.scrollIntoView({ block: "start" });
  card?.focus({ preventScroll: true });
};
onMounted(() => {
  showLinkedProject();
  window.addEventListener("hashchange", showLinkedProject);
});
</script>

<template>
  <div class="app-wrapper">
    <a href="#main-content" class="skip-link">{{ t("nav.skip") }}</a>
    <Navbar page="projects" />
    <main id="main-content" tabindex="-1">
      <section id="projects" class="section projects-page">
        <div class="container">
          <a href="/#projects" class="projects-back"><span aria-hidden="true">←</span> {{ t("projects.back") }}</a>
          <h1 class="section-title">{{ t("projects.title") }}</h1>
          <p class="section-subtitle">{{ t("projects.subtitle") }}</p>
          <ProjectFilter :active-filter="activeFilter" @change-filter="activeFilter = $event" />
          <ProjectGrid :projects="filtered" />
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.projects-page { padding-top: 7rem; }
.projects-back {
  display: inline-block;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
  text-decoration: none;
}
.projects-back:hover { color: var(--text-primary); text-decoration: underline; text-underline-offset: 4px; }
</style>
