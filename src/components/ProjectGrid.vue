<script setup>
import { computed } from "vue";
import ProjectCard from "./ProjectCard.vue";
import { useI18n } from "../i18n";

const props = defineProps({
  projects: { type: Array, required: true }
});

const { locale } = useI18n();
const localized = computed(() =>
  props.projects.map((project) => (locale.value === "en" && project.en ? { ...project, ...project.en } : project))
);
</script>

<template>
  <transition-group name="project-grid" tag="div" class="projects-grid">
    <div v-for="project in localized" :key="project.id" class="grid-item">
      <ProjectCard :project="project" />
    </div>
  </transition-group>
</template>

<style scoped>
.projects-grid {
  border-bottom: 1px solid var(--line);
}

.project-grid-enter-active {
  transition: opacity 180ms var(--ease);
}

.project-grid-enter-from {
  opacity: 0;
}

/* Filtered-out rows go at once, so the list does not jump twice. */
.project-grid-leave-active {
  display: none;
}
</style>
