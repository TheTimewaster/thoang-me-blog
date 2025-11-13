<template>
  <div class="px-4 md:px-8 lg:flex lg:gap-8">
    <!-- content column -->
    <SliceZone class="w-full" :slices="articleData.slices" wrapper="article" :components="components" />
  </div>
</template>

<script setup lang="ts">
import { computed } from '#imports';
import { components } from '~/slices';
import type { ArticleDocument } from '~~/prismicio-types';

const { articleDoc } = defineProps<{
  articleDoc: ArticleDocument;
}>();

const articleData = computed(() => {
  return articleDoc.data;
});
</script>
