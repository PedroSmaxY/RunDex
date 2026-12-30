<script setup lang="ts">
useTheme();

const localeHead = useLocaleHead({
  dir: true,
  seo: true,
});

useHead(() => ({
  htmlAttrs: {
    lang: localeHead.value.htmlAttrs?.lang,
    dir: localeHead.value.htmlAttrs?.dir,
  },
  link: [...(localeHead.value.link ?? [])],
  meta: [...(localeHead.value.meta ?? [])],
}));
</script>

<template>
  <NuxtPage />
</template>
