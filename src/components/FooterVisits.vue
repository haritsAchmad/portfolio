<script setup>
import { computed, onMounted, ref } from "vue";
import { useI18n } from "../i18n";
import { activeViewers } from "../presence";
import { countryName, fetchVisits, flagUrl, formatDay } from "../visits";

const VISIBLE_COUNTRIES = 12;

const { locale, t } = useI18n();
const visits = ref(null);
const missingFlags = ref(new Set());

const formatNumber = (value) => new Intl.NumberFormat(locale.value).format(value);
const countries = computed(() => visits.value.countries.slice(0, VISIBLE_COUNTRIES));
const hiddenCount = computed(() => visits.value.countries.length - countries.value.length);

onMounted(async () => {
  visits.value = await fetchVisits();
});
</script>

<template>
  <!-- Shown only when the totals are available; the footer works without them. -->
  <section v-if="visits" class="visits" :aria-label="t('visits.title')">
    <p class="visits-total"><strong>{{ formatNumber(visits.total) }}</strong> {{ t("visits.total") }}</p>
    <p v-if="activeViewers" class="visits-now">
      <span class="visits-dot" aria-hidden="true"></span>
      <strong>{{ formatNumber(activeViewers) }}</strong> {{ t("visits.now") }}
    </p>
    <ul v-if="countries.length" class="visits-countries">
      <li v-for="country in countries" :key="country.code">
        <img
          v-if="!missingFlags.has(country.code)"
          :src="flagUrl(country.code)"
          alt=""
          width="20"
          height="15"
          loading="lazy"
          @error="missingFlags.add(country.code)"
        />
        <span>{{ countryName(country.code, locale) }}</span>
        <strong>{{ formatNumber(country.visits) }}</strong>
        <span v-if="country.last" class="visits-last">{{ t("visits.last") }} {{ formatDay(country.last, locale) }}</span>
      </li>
      <li v-if="hiddenCount > 0">+{{ hiddenCount }} {{ t("visits.more") }}</li>
    </ul>
    <p v-if="countries.length" class="visits-note">{{ t("visits.note") }}</p>
  </section>
</template>

<style scoped>
.visits {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-align: center;
}

.visits strong {
  color: var(--text-primary);
}

.visits-total {
  display: inline-flex;
  align-items: baseline;
  gap: 0.6rem;
}

.visits-total strong {
  font-size: 1.25rem;
}

.visits-now {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.visits-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-public);
}

.visits-countries {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1.25rem;
  list-style: none;
}

.visits-countries li {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.visits-countries img {
  border-radius: 2px;
  box-shadow: 0 0 0 1px var(--border-strong);
}

.visits-last,
.visits-note {
  font-size: 0.78rem;
  color: var(--text-muted);
}
</style>
