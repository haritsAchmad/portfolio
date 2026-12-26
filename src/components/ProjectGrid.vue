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
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  align-items: stretch;
}

.project-grid-enter-active,
.project-grid-leave-active,
.project-grid-move {
  transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-grid-enter-from,
.project-grid-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.97);
}

@media (max-width: 868px) {
  .projects-grid { grid-template-columns: 1fr; }
}
</style>
