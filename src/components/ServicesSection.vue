<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";
import { services } from "../data/services";
import { PROJECTS_PAGE, projects } from "../data/projects";
import ContactOptions from "./ContactOptions.vue";

const { locale, t } = useI18n();

const projectById = new Map(projects.map((project) => [project.id, project]));

const localizedServices = computed(() =>
  services.map((service) => ({
    key: service.key,
    ...service[locale.value],
    evidence: service.evidence.map((item) => {
      const project = projectById.get(item.project);
      return {
        id: item.project,
        title: project.title,
        kind: t(`projects.kind.${project.kind}`),
        note: item[locale.value]
      };
    })
  }))
);
</script>

<template>
  <section id="services" class="section" aria-labelledby="services-title">
    <div class="container">
      <h2 id="services-title" class="section-title">{{ t("services.title") }}</h2>
      <p class="section-subtitle">{{ t("services.subtitle") }}</p>
      <p id="service-evidence-hint" class="visually-hidden">{{ t("services.evidenceHint") }}</p>

      <div class="services-grid">
        <article
          v-for="service in localizedServices"
          :key="service.key"
          class="service-card"
          :data-service="service.key"
          :aria-labelledby="`service-${service.key}`"
        >
          <h3 :id="`service-${service.key}`" class="service-title">{{ service.title }}</h3>
          <p class="service-summary">{{ service.summary }}</p>

          <h4 class="label">{{ t("services.includes") }}</h4>
          <ul class="service-items">
            <li v-for="item in service.items" :key="item">{{ item }}</li>
          </ul>
          <p class="service-limits">
            <strong>{{ t("services.limits") }}:</strong> {{ service.limits }}
          </p>

          <h4 class="label">{{ t("services.evidence") }}</h4>
          <ul class="service-evidence">
            <li v-for="item in service.evidence" :key="item.id">
              <a
                :href="`${PROJECTS_PAGE}#project-${item.id}`"
                class="evidence-link"
                aria-describedby="service-evidence-hint"
              >{{ item.title }}</a>
              <span class="evidence-kind">{{ item.kind }}</span>
              <span class="evidence-note">{{ item.note }}</span>
            </li>
          </ul>
        </article>
      </div>

      <p class="services-honesty">{{ t("services.honesty") }}</p>

      <div class="services-cta">
        <div>
          <h3 class="cta-title">{{ t("services.ctaTitle") }}</h3>
          <p class="cta-text">{{ t("services.ctaText") }}</p>
        </div>
        <ContactOptions id-prefix="services" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3rem 4rem;
}

.service-card {
  padding-top: 1.5rem;
  border-top: 1px solid var(--line-strong);
}

.service-title {
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.75rem;
}

.service-summary {
  margin-top: 0.5rem;
  color: var(--text-secondary);
}

.service-card .label {
  margin: 1.25rem 0 0.5rem;
}

.service-items {
  display: grid;
  gap: 0.25rem;
  padding-left: 1.125rem;
}

.service-items li::marker {
  color: var(--text-muted);
}

.service-limits {
  margin-top: 1.25rem;
  font-size: 0.875rem;
  line-height: 1.375rem;
  color: var(--text-secondary);
}

.service-limits strong {
  font-weight: 500;
  color: var(--text-primary);
}

.service-evidence {
  list-style: none;
  font-size: 0.875rem;
  line-height: 1.375rem;
}

.service-evidence li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 0.75rem;
  padding: 0.75rem 0;
  border-top: 1px solid var(--line);
}

.evidence-link {
  font-weight: 500;
  color: var(--accent-text);
  text-decoration: none;
}

.evidence-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.evidence-kind {
  color: var(--text-muted);
}

.evidence-note {
  flex-basis: 100%;
  color: var(--text-secondary);
}

.services-honesty {
  max-width: 44rem;
  margin-top: 3rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.services-cta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
  gap: 2rem;
  margin-top: 3rem;
  padding: 2rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg-raised);
}

.cta-title {
  font-size: 1.25rem;
  font-weight: 500;
}

.cta-text {
  margin-top: 0.25rem;
  color: var(--text-secondary);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 868px) {
  .services-grid,
  .services-cta {
    grid-template-columns: minmax(0, 1fr);
  }

  .services-cta {
    gap: 1.5rem;
    padding: 1.5rem;
  }
}
</style>
