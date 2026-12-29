<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";
import { experience, story } from "../data/experience";

const { locale, t } = useI18n();
const jobs = computed(() => experience.map(({ key, ...text }) => ({ key, ...text[locale.value] })));
</script>

<template>
  <div class="about-experience">
    <h3 class="about-card-title">{{ t("about.experience") }}</h3>
    <div class="experience-story">
      <p v-for="paragraph in story[locale]" :key="paragraph">{{ paragraph }}</p>
    </div>
    <div class="timeline">
      <div v-for="job in jobs" :key="job.key" class="timeline-item" :data-job="job.key">
        <p class="job-date">{{ job.date }}</p>
        <div>
          <h4 class="job-role">{{ job.role }}</h4>
          <p class="job-company">{{ job.company }}</p>
          <p v-if="job.unit" class="job-unit">{{ job.unit }}</p>
          <ul class="job-details">
            <li v-for="detail in job.details" :key="detail">{{ detail }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.experience-story {
  display: grid;
  gap: 1rem;
  max-width: 40rem;
  margin-bottom: 2.5rem;
  color: var(--text-secondary);
}

.timeline-item {
  display: grid;
  grid-template-columns: 160px minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--line);
}

.job-date,
.job-unit {
  font-size: 0.875rem;
  line-height: 1.5rem;
  color: var(--text-muted);
}

.job-role {
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
}

.job-company {
  color: var(--text-secondary);
}

.job-details {
  display: grid;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding-left: 1.125rem;
  font-size: 0.875rem;
  line-height: 1.375rem;
  color: var(--text-secondary);
}

.job-details li::marker {
  color: var(--text-muted);
}

@media (max-width: 520px) {
  .timeline-item {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.25rem;
  }
}
</style>
