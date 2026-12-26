<script setup>
import FooterVisits from "./FooterVisits.vue";
import { useI18n } from "../i18n";

const { t } = useI18n();
</script>

<template>
  <footer class="footer">
    <FooterVisits class="container" />
    <div class="container footer-content">
      <p>&copy; 2026 Harits.Dev. {{ t("footer.rights") }}</p>
      <nav class="footer-links" :aria-label="t('footer.links')">
        <a href="https://github.com/haritsAchmad" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/harits-achmad-fauzan-815b5926b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:harits.achmad2003@gmail.com">Email</a>
      </nav>
      <p>{{ t("footer.built") }}</p>
    </div>
    <details id="privacy" class="container privacy-notice">
      <summary>{{ t("privacy.title") }}</summary>
      <p>{{ t("privacy.analytics") }}</p>
      <p>{{ t("privacy.form") }}</p>
      <p>{{ t("privacy.providers") }}</p>
      <p>{{ t("privacy.retention") }}</p>
    </details>
  </footer>
</template>

<style scoped>
.footer { border-top: 1px solid var(--border-glass); padding: 2rem 0; background: var(--footer-bg); }
.footer-content { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; justify-content: space-between; color: var(--text-muted); font-size: 0.85rem; }
.footer-links { display: flex; gap: 1.25rem; }
.footer-links a { color: var(--text-secondary); text-decoration: none; }
.footer-links a:hover { color: var(--text-primary); text-decoration: underline; }
.privacy-notice { margin-top: 1.25rem; color: var(--text-muted); font-size: 0.8rem; line-height: 1.6; }
.privacy-notice summary { cursor: pointer; color: var(--text-secondary); font-weight: 600; width: fit-content; }
.privacy-notice p { margin-top: 0.6rem; max-width: 760px; }

@media (max-width: 868px) {
  .footer-content { flex-direction: column; align-items: center; text-align: center; }
}
</style>
