<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";
import { specs } from "../data/specs";

const { locale, t } = useI18n();

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
});

const specRows = computed(() =>
  Object.entries(specs[props.project.id] ?? {}).map(([key, text]) => ({ key, text: text[locale.value] }))
);
</script>

<template>
  <!-- Anchor target for service evidence links (ServicesSection). -->
  <article :id="`project-${project.id}`" class="project-card" tabindex="-1">
    <div class="project-row">
      <div>
        <h3 class="project-title">{{ project.title }}</h3>
        <p class="project-kind">{{ t(`projects.kind.${project.kind}`) }}</p>
      </div>
      <p class="project-desc">{{ project.description }}</p>
      <p class="project-tech">{{ project.techStack.join(", ") }}</p>
    </div>

    <div class="project-more">
      <details class="project-details">
        <summary>{{ t("projects.details") }}</summary>
        <div class="details-grid">
          <div>
            <p class="project-role">{{ project.role }}</p>
            <p v-if="project.status" class="project-status">{{ project.status }}</p>
            <h4 class="label">{{ t("projects.contribution") }}</h4>
            <ul class="features-list">
              <li v-for="(feature, idx) in project.features" :key="idx">{{ feature }}</li>
            </ul>
            <p class="impact-text"><strong>{{ t("projects.result") }}</strong> {{ project.impact }}</p>
          </div>
          <div v-if="specRows.length" class="project-specs">
            <h4 class="label">{{ t("projects.specs.title") }}</h4>
            <dl class="record">
              <div v-for="row in specRows" :key="row.key">
                <dt>{{ t(`projects.specs.${row.key}`) }}</dt>
                <dd>{{ row.text }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </details>
      <div v-if="project.siteUrl || project.repositoryUrl" class="project-links">
        <a v-if="project.siteUrl" class="text-link" :href="project.siteUrl" target="_blank" rel="noopener noreferrer">
          {{ t("projects.site") }} <span aria-hidden="true">↗</span>
        </a>
        <a v-if="project.repositoryUrl" class="text-link" :href="project.repositoryUrl" target="_blank" rel="noopener noreferrer">
          {{ t("projects.repository") }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  padding: 1.5rem 0;
  border-top: 1px solid var(--line);
  scroll-margin-top: 80px;
}

.project-card:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 4px;
}

.project-row {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr) 240px;
  gap: 2rem;
}

.project-title {
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.5rem;
  overflow-wrap: anywhere;
}

.project-kind {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.project-desc {
  max-width: 36rem;
  color: var(--text-secondary);
}

.project-tech {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.375rem;
  color: var(--text-secondary);
}

/* Lined up with the description column. */
.project-more {
  position: relative;
  margin: 0.75rem 0 0 292px;
  font-size: 0.875rem;
}

.project-details summary {
  width: fit-content;
  padding: 0.25rem 0;
  color: var(--text-primary);
  cursor: pointer;
}

.project-details summary::marker {
  color: var(--text-muted);
}

.project-details summary:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 2rem;
  padding: 1rem 0 0.5rem;
  line-height: 1.375rem;
  color: var(--text-secondary);
}

.project-role {
  color: var(--text-primary);
}

.project-status {
  color: var(--text-muted);
}

.details-grid .label {
  margin: 1.25rem 0 0.5rem;
}

.project-specs .label {
  margin-top: 0;
}

.features-list {
  display: grid;
  gap: 0.5rem;
  padding-left: 1.125rem;
}

.features-list li::marker {
  color: var(--text-muted);
}

.impact-text {
  margin-top: 1.25rem;
}

.impact-text strong {
  font-weight: 500;
  color: var(--text-primary);
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
  margin-top: 0.5rem;
}

@media (max-width: 968px) {
  .project-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
  }

  .project-more {
    margin-left: 0;
  }
}
</style>
