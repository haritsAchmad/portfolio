<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";
import { experience, story } from "../data/experience";

const { locale, t } = useI18n();
const jobs = computed(() => experience.map(({ key, marker, ...text }) => ({ key, marker, ...text[locale.value] })));
</script>

<template>
  <div class="about-experience glass">
    <h3 class="about-card-title">{{ t("about.experience") }}</h3>
    <div class="experience-story">
      <p v-for="paragraph in story[locale]" :key="paragraph">{{ paragraph }}</p>
    </div>
    <div class="timeline">
      <div v-for="job in jobs" :key="job.key" class="timeline-item" :data-job="job.key">
        <div class="timeline-marker" :class="job.marker"></div>
        <div class="timeline-content">
          <span class="job-date">{{ job.date }}</span>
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
