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
        <article v-for="item in items" :key="item.key" class="certificate-card" :data-certificate="item.key">
          <a class="certificate-preview" :href="item.pdf" target="_blank" rel="noopener noreferrer" :aria-label="`${item.name}: ${copy.view} — ${copy.hint}`">
            <img :src="item.image.src" :alt="item.alt" :width="item.image.width" :height="item.image.height" loading="lazy" decoding="async" />
          </a>
          <div class="certificate-content">
            <p class="certificate-badge">{{ item.badge }}</p>
            <h3>{{ item.name }}</h3>
            <p v-if="item.subtitle" class="certificate-qualification">{{ item.subtitle }}</p>
            <p class="certificate-issuer">{{ item.issuer }}</p>
            <dl class="record certificate-meta">
              <div v-for="[label, value] in item.facts" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
            </dl>
            <h4 class="label">{{ item.scope }}</h4>
            <ul class="certificate-skills"><li v-for="skill in item.items" :key="skill">{{ skill }}</li></ul>
            <p v-if="item.detail" class="certificate-detail">{{ item.detail }}</p>
            <div class="certificate-actions">
              <a class="btn btn-secondary" :href="item.pdf" target="_blank" rel="noopener noreferrer" :aria-describedby="`certificate-${item.key}-hint`">{{ copy.view }} <span aria-hidden="true">↗</span></a>
              <a class="text-link" :href="item.pdf" download>{{ copy.download }} <span aria-hidden="true">↓</span></a>
            </div>
            <p :id="`certificate-${item.key}-hint`" class="certificate-detail">{{ copy.hint }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.certificate-card { display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: 2rem; padding: 2.5rem 0; border-top: 1px solid var(--line); align-items: start; }
.certificate-card:last-child { padding-bottom: 0; }
.certificate-preview img { display: block; width: 100%; height: auto; border: 1px solid var(--line); border-radius: 4px; }
.certificate-badge { font-size: .875rem; color: var(--text-muted); }
.certificate-content { max-width: 40rem; }
.certificate-content h3 { margin-top: .25rem; font-size: 1.5rem; font-weight: 500; line-height: 1.25; }
.certificate-qualification, .certificate-issuer { margin-top: .5rem; color: var(--text-secondary); }
.certificate-meta { margin: 1.25rem 0; border-bottom: 1px solid var(--line); }
.certificate-content .label { margin-bottom: .5rem; }
.certificate-skills { display: grid; gap: .25rem; padding-left: 1.125rem; color: var(--text-secondary); }
.certificate-skills li::marker { color: var(--text-muted); }
.certificate-detail { margin-top: .75rem; font-size: .8125rem; color: var(--text-muted); }
.certificate-actions { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.5rem; margin-top: 1.5rem; }
@media (max-width: 720px) {
  .certificate-card { grid-template-columns: minmax(0, 1fr); gap: 1.5rem; padding: 2rem 0; }
  .certificate-preview { max-width: 240px; }
}
</style>
