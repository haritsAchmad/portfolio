<script setup>
import { useI18n } from "../i18n";
import { useCv } from "../useCv";

const { t } = useI18n();
const { cvUrl, cvFilename } = useCv();
</script>

<template>
  <header id="hero" class="hero-section">
    <div class="container hero-wrapper">
      <div class="hero-content">
        <h1 class="hero-title">{{ t("hero.title") }}</h1>
        <p class="hero-desc">{{ t("hero.intro") }}</p>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary">{{ t("hero.projects") }}</a>
          <a href="#services" class="btn btn-secondary">{{ t("hero.services") }}</a>
        </div>
      </div>

      <div class="hero-card">
        <div class="hero-person">
          <img
            src="../assets/harits_photo.jpeg"
            :alt="t('hero.photoAlt')"
            class="hero-photo"
            width="132"
            height="176"
            fetchpriority="high"
          />
          <div>
            <p class="hero-name">Harits Achmad Fauzan</p>
            <p class="hero-job">{{ t("hero.job") }}</p>
          </div>
        </div>
        <dl class="record">
          <div><dt>{{ t("hero.card.place") }}</dt><dd>{{ t("contact.place") }}</dd></div>
          <div><dt>{{ t("hero.card.education") }}</dt><dd>{{ t("hero.card.degree") }}</dd></div>
          <div><dt>{{ t("hero.card.certified") }}</dt><dd>BNSP Software Engineer, 2025</dd></div>
          <div><dt>{{ t("hero.card.status") }}</dt><dd>{{ t("hero.badge") }}</dd></div>
          <div>
            <dt>{{ t("hero.card.files") }}</dt>
            <dd class="hero-files">
              <a :href="cvUrl" :download="cvFilename">{{ t("hero.cv") }}</a>
              <a href="https://github.com/haritsAchmad" target="_blank" rel="noopener noreferrer">{{ t("hero.github") }}</a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero-section {
  padding: 8rem 0 5rem;
}

.hero-wrapper {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 4rem;
  align-items: center;
  animation: hero-in 400ms var(--ease);
}

@keyframes hero-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 500;
  line-height: 1.07;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.hero-desc {
  max-width: 34rem;
  margin: 1.5rem 0 2rem;
  font-size: 1.125rem;
  line-height: 1.75rem;
  color: var(--text-secondary);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.hero-card {
  padding: 1.5rem 1.5rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg-raised);
}

.hero-person {
  display: flex;
  align-items: flex-end;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
}

/* Shown at the 3:4 ratio of a printed ID photo. */
.hero-photo {
  flex: none;
  width: 132px;
  height: 176px;
  border-radius: 4px;
  object-fit: cover;
  object-position: center 10%;
}

.hero-name {
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.625rem;
}

.hero-job {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.hero-files {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
}

@media (max-width: 968px) {
  .hero-section {
    padding: 6.5rem 0 3.5rem;
  }

  .hero-wrapper {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }

  .hero-title {
    font-size: 2.375rem;
    line-height: 1.12;
  }

  .hero-desc {
    font-size: 1rem;
  }

  .hero-card {
    max-width: 480px;
  }
}
</style>
