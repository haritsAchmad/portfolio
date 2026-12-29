<script setup>
import { computed } from "vue";
import { useI18n } from "../i18n";

defineProps({
  activeFilter: {
    type: String,
    required: true
  }
});

defineEmits(["change-filter"]);

const { t } = useI18n();
const filters = computed(() => [
  { value: "all", label: t("projects.filters.all") },
  { value: "internal-tools", label: t("projects.filters.internal") },
  { value: "ai-experimentation", label: t("projects.filters.ai") },
  { value: "business-systems", label: t("projects.filters.business") },
  { value: "legacy-modernization", label: t("projects.filters.legacy") },
  { value: "gis-public", label: t("projects.filters.gis") }
]);
</script>

<template>
  <div class="filter-container">
    <button
      v-for="filter in filters"
      :key="filter.value"
      type="button"
      class="filter-btn"
      :class="{ active: activeFilter === filter.value }"
      :aria-pressed="activeFilter === filter.value"
      @click="$emit('change-filter', filter.value)"
    >
      {{ filter.label }}
    </button>
  </div>
</template>

<style scoped>
.filter-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.filter-btn {
  min-height: 40px;
  padding: 0 1rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background-color 150ms var(--ease), color 150ms var(--ease);
}

.filter-btn:hover {
  color: var(--text-primary);
  background: var(--bg-hover);
}

.filter-btn.active {
  color: var(--bg-primary);
  background: var(--text-primary);
  border-color: var(--text-primary);
}
</style>
