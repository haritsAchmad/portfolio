<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";
import { processSteps } from "../data/services";

const { locale, t } = useI18n();
const steps = computed(() => processSteps.map((step) => step[locale.value]));
</script>

<template>
  <section id="process" class="section process-section" aria-labelledby="process-title">
    <div class="container">
      <h2 id="process-title" class="section-title">{{ t("process.title") }}</h2>
      <p class="section-subtitle">{{ t("process.subtitle") }}</p>
      <p class="process-consultation">{{ t("process.consultation") }}</p>
      <ol class="process-steps">
        <li v-for="(step, index) in steps" :key="index" class="process-step">
          <span class="step-number" aria-hidden="true">{{ index + 1 }}</span>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-text">{{ step.text }}</p>
        </li>
      </ol>
      <p class="process-note">{{ t("process.note") }}</p>
    </div>
  </section>
</template>

<style scoped>
.process-consultation {
  max-width: 44rem;
  margin: -1.5rem 0 3rem;
  color: var(--text-secondary);
}

.process-steps {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem;
}

.process-step {
  padding-top: 1rem;
  border-top: 1px solid var(--line-strong);
}

.step-number {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.step-title {
  margin: 0.5rem 0;
  font-size: 1rem;
  font-weight: 500;
}

.step-text,
.process-note {
  font-size: 0.875rem;
  line-height: 1.375rem;
  color: var(--text-secondary);
}

.process-note {
  max-width: 44rem;
  margin-top: 2.5rem;
}

@media (max-width: 868px) {
  .process-consultation {
    margin: -0.5rem 0 2rem;
  }

  .process-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .process-steps {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }
}
</style>
