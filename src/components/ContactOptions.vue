<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";
import { mailtoUrl, whatsappUrl } from "../contactLinks";

// Rendered in more than one section, so hint IDs take a prefix.
const props = defineProps({
  idPrefix: { type: String, required: true }
});

const { t } = useI18n();
const whatsappHref = computed(() => whatsappUrl(t("contactOptions.whatsappMessage")));
const emailHref = computed(() => mailtoUrl(t("contactOptions.emailSubject"), t("contactOptions.emailBody")));
const hintId = (name) => `${props.idPrefix}-${name}-hint`;
</script>

<template>
  <div class="contact-options" role="group" :aria-label="t('contactOptions.label')">
    <div class="contact-option">
      <a
        :href="whatsappHref"
        class="btn btn-primary"
        target="_blank"
        rel="noopener noreferrer"
        data-contact="whatsapp"
        :aria-describedby="hintId('whatsapp')"
      >
        {{ t("contactOptions.whatsapp") }}
        <span aria-hidden="true">↗</span>
      </a>
      <p :id="hintId('whatsapp')" class="option-hint">{{ t("contactOptions.whatsappHint") }}</p>
    </div>
    <div class="contact-option">
      <a :href="emailHref" class="btn btn-secondary" data-contact="email" :aria-describedby="hintId('email')">
        {{ t("contactOptions.email") }}
      </a>
      <p :id="hintId('email')" class="option-hint">{{ t("contactOptions.emailHint") }}</p>
    </div>
  </div>
</template>

<style scoped>
.contact-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 1rem;
}

.contact-option {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.option-hint {
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--text-muted);
}
</style>
