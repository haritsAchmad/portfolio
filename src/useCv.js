import { computed } from "vue";
import { cvFiles } from "./data/cv";
import { useI18n } from "./i18n";

export const useCv = () => {
  const { locale } = useI18n();
  const cvUrl = computed(() => encodeURI(`/${cvFiles[locale.value]}`));

  return { cvUrl, cvFilename: "CV_Harits_Achmad_Fauzan.pdf" };
};
