<script setup>
import { computed, ref, nextTick } from "vue";
import { skills } from "./data/profile";
import { PROJECTS_PAGE, featuredProjects, projects } from "./data/projects";
import CertificationsSection from "./components/CertificationsSection.vue";
import Navbar from "./components/Navbar.vue";
import ExperienceTimeline from "./components/ExperienceTimeline.vue";
import HeroSection from "./components/HeroSection.vue";
import ProjectGrid from "./components/ProjectGrid.vue";
import SiteFooter from "./components/SiteFooter.vue";
import ServicesSection from "./components/ServicesSection.vue";
import ProcessSection from "./components/ProcessSection.vue";
import ContactOptions from "./components/ContactOptions.vue";
import { useI18n } from "./i18n";

const { locale, t } = useI18n();
const skillGroups = computed(() =>
  skills.map(({ name, items }) => ({ name: name[locale.value], items: items.map((item) => item[locale.value] ?? item).join(", ") }))
);

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const contactForm = ref({ name: "", email: "", message: "" });
const botcheck = ref("");
const formSubmitted = ref(false);
const isSending = ref(false);
// Holds a key from contact.errors so the message follows the selected language.
const formError = ref("");

const CONTACT_LIMITS = Object.freeze({ name: 100, email: 254, message: 2000 });
const CONTACT_COOLDOWN_MS = 30_000;
const LAST_CONTACT_SUBMISSION_KEY = "portfolio_last_contact_submission";
const unsafeMarkupPattern = /<\/?[a-z][\s\S]*?>|javascript:/i;
const SUCCESS_VISIBLE_MS = 4000;

// The cooldown is remembered in localStorage when the browser allows it, and
// always in memory for this page, so blocked storage never breaks the form.
let lastSubmissionInPage = 0;
const readLastSubmission = () => {
  try {
    return Number(localStorage.getItem(LAST_CONTACT_SUBMISSION_KEY) || 0);
  } catch {
    return 0;
  }
};
const rememberSubmission = (at) => {
  lastSubmissionInPage = at;
  try {
    localStorage.setItem(LAST_CONTACT_SUBMISSION_KEY, String(at));
  } catch {
    // Storage blocked or full: the in-page value still enforces the cooldown.
  }
};

// Screen readers hear the confirmation through the status region around it;
// keyboard focus moves to the confirmation (the submit button disappears) and
// back to the form when the form returns.
const successMessage = ref(null);
const firstContactField = ref(null);

const showSuccess = async () => {
  formSubmitted.value = true;
  await nextTick();
  successMessage.value?.focus();
  setTimeout(async () => {
    const hadFocus = Boolean(successMessage.value?.contains(document.activeElement));
    formSubmitted.value = false;
    await nextTick();
    if (hadFocus) firstContactField.value?.focus();
  }, SUCCESS_VISIBLE_MS);
};

const submitForm = async () => {
  formError.value = "";
  if (botcheck.value) return;

  const { name, email, message } = contactForm.value;
  if (!name || !email || !message) {
    formError.value = "required";
    return;
  }
  if (
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    message.length > CONTACT_LIMITS.message
  ) {
    formError.value = "tooLong";
    return;
  }
  if (unsafeMarkupPattern.test(`${name}\n${message}`)) {
    formError.value = "markup";
    return;
  }

  const lastSubmission = Math.max(readLastSubmission(), lastSubmissionInPage);
  if (Date.now() - lastSubmission < CONTACT_COOLDOWN_MS) {
    formError.value = "cooldown";
    return;
  }

  try {
    if (!WEB3FORMS_ACCESS_KEY) {
      throw new Error("VITE_WEB3FORMS_ACCESS_KEY belum dikonfigurasi");
    }

    isSending.value = true;
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: contactForm.value.name,
        email: contactForm.value.email,
        message: contactForm.value.message,
        subject: "Pesan Baru dari Web Portofolio Harits.Dev"
      })
    });

    if (!response.ok) throw new Error("Gagal mengirim pesan");
    // Web3Forms confirms delivery with {"success": true}; anything else is a failure.
    const result = await response.json().catch(() => null);
    if (result?.success !== true) throw new Error("Pengiriman tidak dikonfirmasi");
  } catch (error) {
    formError.value = "failed";
    return;
  } finally {
    isSending.value = false;
  }

  rememberSubmission(Date.now());
  contactForm.value = { name: "", email: "", message: "" };
  await showSuccess();
};
</script>

<template>
  <div class="app-wrapper">
    <a href="#main-content" class="skip-link">{{ t("nav.skip") }}</a>
    <Navbar />
    <main id="main-content" tabindex="-1">
    <HeroSection />

    <section id="projects" class="section projects-section">
      <div class="container">
        <h2 class="section-title">{{ t("projects.title") }}</h2>
        <p class="section-subtitle">
          {{ t("projects.featured") }}
        </p>

        <ProjectGrid :projects="featuredProjects" />
        <p class="projects-more">
          <a :href="PROJECTS_PAGE" class="btn btn-secondary">{{ t("projects.seeAll") }} ({{ projects.length }})</a>
        </p>
      </div>
    </section>

    <ServicesSection />
    <ProcessSection />

    <section id="about" class="section">
      <div class="container">
        <h2 class="section-title">{{ t("about.title") }}</h2>
        <p class="section-subtitle">
          {{ t("about.subtitle") }}
        </p>

        <div class="about-grid">
          <div class="about-bio">
            <h3 class="about-card-title">{{ t("about.profile") }}</h3>
            <p class="bio-text">
              {{ t("about.bio") }}
            </p>

            <p class="edu-uni">IPB University</p>
            <p class="edu-degree">{{ t("about.degree") }}</p>
            <p class="edu-date">{{ locale === "en" ? "August 2021 - August 2025 (GPA 3.54)" : "Agustus 2021 - Agustus 2025 (IPK 3.54)" }}</p>

            <h4 class="skills-title">{{ t("about.skills") }}</h4>
            <dl class="skills">
              <div v-for="group in skillGroups" :key="group.name">
                <dt class="label">{{ group.name }}</dt>
                <dd>{{ group.items }}</dd>
              </div>
            </dl>
          </div>

          <ExperienceTimeline />
        </div>
      </div>
    </section>

    <CertificationsSection />

    <section id="contact" class="section">
      <div class="container">
        <h2 class="section-title">{{ t("contact.title") }}</h2>
        <p class="section-subtitle">
          {{ t("contact.subtitle") }}
        </p>

        <div class="contact-grid">
          <div class="contact-info">
            <h3 class="info-title">{{ t("contact.heading") }}</h3>
            <p class="info-desc">
              {{ t("contact.description") }}
            </p>

            <ContactOptions id-prefix="contact" class="info-options" />

            <dl class="record">
              <div><dt>{{ t("contact.formEmail") }}</dt><dd><a href="mailto:harits.achmad2003@gmail.com">harits.achmad2003@gmail.com</a></dd></div>
              <div><dt>{{ t("contact.phone") }}</dt><dd><a href="tel:+6281310083944">+62 813-1008-3944</a></dd></div>
              <div><dt>{{ t("contact.location") }}</dt><dd>{{ t("contact.place") }}</dd></div>
              <div>
                <dt>{{ t("contact.profiles") }}</dt>
                <dd class="social-links">
                  <a href="https://github.com/haritsAchmad" target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a href="https://www.linkedin.com/in/harits-achmad-fauzan-815b5926b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href="https://www.instagram.com/haritsachmad" target="_blank" rel="noopener noreferrer">Instagram</a>
                </dd>
              </div>
            </dl>
          </div>

          <div class="contact-form-container">
            <form v-if="!formSubmitted" @submit.prevent="submitForm" class="contact-form">
              <input
                v-model="botcheck"
                type="checkbox"
                name="botcheck"
                class="contact-honeypot"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
              />
              <div class="form-group">
                <label for="name">{{ t("contact.formName") }}</label>
                <input id="name" ref="firstContactField" v-model="contactForm.name" required maxlength="100" :placeholder="t('contact.namePlaceholder')" class="field-input" />
              </div>
              <div class="form-group">
                <label for="email">{{ t("contact.formEmail") }}</label>
                <input id="email" v-model="contactForm.email" type="email" required maxlength="254" :placeholder="t('contact.emailPlaceholder')" class="field-input" />
              </div>
              <div class="form-group">
                <label for="message">{{ t("contact.formMessage") }}</label>
                <textarea id="message" v-model="contactForm.message" rows="4" required maxlength="2000" :placeholder="t('contact.messagePlaceholder')" class="field-input"></textarea>
              </div>
              <p v-if="formError" class="form-error" role="alert">{{ t(`contact.errors.${formError}`) }}</p>
              <button type="submit" class="btn btn-ink" :disabled="isSending">
                {{ isSending ? t("contact.sending") : t("contact.send") }}
              </button>
            </form>

            <!-- Always in the page so the confirmation inserted into it is announced. -->
            <div class="contact-status" role="status" aria-live="polite" aria-atomic="true">
              <div v-if="formSubmitted" ref="successMessage" class="success-message" tabindex="-1">
                <span class="success-icon" aria-hidden="true">✓</span>
                <h3 class="success-title">{{ t("contact.success") }}</h3>
                <p class="success-desc">{{ t("contact.successDescription") }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style>
/* The hero already ends with space of its own. */
.projects-section { padding-top: 0; }
.projects-more { margin-top: 2rem; }

.about-grid {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 5rem;
  align-items: start;
}
.about-card-title,
.info-title {
  margin-bottom: 0.75rem;
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.75rem;
}
.bio-text { margin-bottom: 1.5rem; color: var(--text-secondary); }
.edu-uni { font-weight: 500; }
.edu-degree { color: var(--text-secondary); }
.edu-date { font-size: 0.875rem; color: var(--text-muted); }
.skills-title { margin: 2rem 0 0.75rem; font-size: 1rem; font-weight: 500; }
.skills > div { padding: 0.75rem 0; border-top: 1px solid var(--line); }
.skills dd { margin-top: 0.25rem; font-size: 0.875rem; line-height: 1.375rem; }

.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4rem;
  align-items: start;
}
.info-desc { margin-bottom: 1.5rem; color: var(--text-secondary); }
.info-options { margin-bottom: 2rem; }
.social-links { display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; }

.contact-form-container {
  padding: 2rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg-raised);
}
.contact-form { display: flex; flex-direction: column; gap: 1.25rem; }
.contact-honeypot { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }
.form-error { color: var(--error-text); font-size: 0.875rem; }
.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-group label { font-size: 0.875rem; }
.field-input {
  padding: 0.75rem 1rem;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font: inherit;
}
.field-input::placeholder { color: var(--text-muted); opacity: 1; }
textarea.field-input { resize: vertical; }
/* No outline reset here: the shared :focus-visible outline in style.css stays visible. */
.field-input:focus { border-color: var(--text-primary); }
.btn:disabled { opacity: 0.65; cursor: wait; }
.success-message:focus { outline: none; }
.success-message:focus-visible { outline: 3px solid var(--focus-ring); outline-offset: 3px; }
.success-icon { color: var(--positive); font-size: 1.5rem; }
.success-title { font-size: 1.25rem; font-weight: 500; }
.success-desc { margin-top: 0.25rem; color: var(--text-secondary); }

@media (max-width: 968px) {
  .about-grid,
  .contact-grid { grid-template-columns: minmax(0, 1fr); gap: 3rem; }
}

@media (max-width: 520px) {
  .contact-form-container { padding: 1.25rem; }
}
</style>
