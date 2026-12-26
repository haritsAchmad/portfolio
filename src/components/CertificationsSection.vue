<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";
import { certificates } from "../data/certificates";

const { locale } = useI18n();
const copy = computed(() => locale.value === "en" ? {
  title: "Certification & Training", subtitle: "Formal recognition of my software engineering competencies, and training I have completed.",
  view: "View certificate (PDF)", download: "Download PDF", hint: "Opens in a new tab · 2 pages"
} : {
  title: "Sertifikasi & Pelatihan", subtitle: "Pengakuan kompetensi dalam pengembangan perangkat lunak, dan pelatihan yang sudah saya ikuti.",
  view: "Lihat sertifikat (PDF)", download: "Unduh PDF", hint: "Dibuka di tab baru · 2 halaman"
});
const items = computed(() => certificates.map(({ key, pdf, image, ...text }) => ({ key, pdf: encodeURI(pdf), image, ...text[locale.value] })));
</script>

<template>
  <section id="certifications" class="section" aria-labelledby="certifications-title">
    <div class="container">
      <h2 id="certifications-title" class="section-title">{{ copy.title }}</h2>
      <p class="section-subtitle">{{ copy.subtitle }}</p>
      <div class="certificate-list">
        <article v-for="item in items" :key="item.key" class="certificate-card glass" :data-certificate="item.key">
          <a class="certificate-preview" :href="item.pdf" target="_blank" rel="noopener noreferrer" :aria-label="`${item.name}: ${copy.view} — ${copy.hint}`">
            <img :src="item.image.src" :alt="item.alt" :width="item.image.width" :height="item.image.height" loading="lazy" decoding="async" />
          </a>
          <div class="certificate-content">
            <p class="certificate-badge">{{ item.badge }}</p>
            <h3>{{ item.name }}</h3>
            <p v-if="item.subtitle" class="certificate-qualification">{{ item.subtitle }}</p>
            <p class="certificate-issuer">{{ item.issuer }}</p>
            <dl class="certificate-meta">
              <div v-for="[label, value] in item.facts" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
            </dl>
            <h4>{{ item.scope }}</h4>
            <ul class="certificate-skills"><li v-for="skill in item.items" :key="skill">{{ skill }}</li></ul>
            <p v-if="item.detail" class="certificate-detail">{{ item.detail }}</p>
            <div class="certificate-actions">
              <a class="certificate-button primary" :href="item.pdf" target="_blank" rel="noopener noreferrer" :aria-describedby="`certificate-${item.key}-hint`">{{ copy.view }} <span aria-hidden="true">↗</span></a>
              <a class="certificate-button" :href="item.pdf" download>{{ copy.download }} <span aria-hidden="true">↓</span></a>
            </div>
            <p :id="`certificate-${item.key}-hint`" class="certificate-detail">{{ copy.hint }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
#certifications { scroll-margin-top: 90px; }
.certificate-list { display: grid; gap: 2rem; }
.certificate-card { display: grid; grid-template-columns: minmax(220px, 320px) minmax(0, 1fr); gap: 3rem; padding: 2.5rem; border-radius: 20px; align-items: center; }
.certificate-preview { display: block; padding: 12px; background: var(--surface-soft); border: 1px solid var(--border-glass); border-radius: 12px; }
.certificate-preview img { display: block; width: 100%; height: auto; border-radius: 4px; }
.certificate-badge { color: var(--accent-text); font-size: .8rem; font-weight: 700; letter-spacing: .04em; margin-bottom: .75rem; }
.certificate-content h3 { font-size: clamp(1.65rem, 4vw, 2.2rem); line-height: 1.25; }
.certificate-qualification { color: var(--text-secondary); margin-top: .35rem; }
.certificate-issuer { color: var(--text-secondary); margin-top: 1rem; }
.certificate-meta { display: flex; flex-wrap: wrap; gap: 1rem 2rem; padding: 1.25rem 0; margin: 1.25rem 0; border-block: 1px solid var(--border-glass); }
.certificate-meta dt, .certificate-detail { color: var(--text-secondary); font-size: .8rem; }
.certificate-meta dd { margin-top: .3rem; font-size: .9rem; }
.certificate-content h4 { font-size: .9rem; margin-bottom: .6rem; }
.certificate-skills { padding-left: 1.2rem; color: var(--text-secondary); font-size: .9rem; }
.certificate-skills li { margin-bottom: .4rem; }
.certificate-skills li::marker { color: var(--accent-text); }
.certificate-detail { margin-top: .75rem; }
.certificate-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.5rem; }
.certificate-button { display: inline-flex; align-items: center; justify-content: center; gap: .6rem; padding: .75rem 1rem; border: 1px solid var(--border-glass); border-radius: 8px; color: var(--text-primary); text-decoration: none; font-size: .85rem; font-weight: 600; }
.certificate-button.primary { background: var(--color-modern); color: #fff; }
.certificate-button:hover { background: #4338ca; color: #fff; }
.certificate-button:focus-visible, .certificate-preview:focus-visible { outline: 3px solid var(--focus-ring); outline-offset: 5px; }
@media (max-width: 720px) {
  .certificate-card { grid-template-columns: 1fr; gap: 1.75rem; padding: 1.5rem; }
  .certificate-preview { max-width: 280px; width: 100%; margin: 0 auto; }
}
@media (max-width: 400px) { .certificate-button { width: 100%; } }
</style>
