<template>
  <li class="perspective-distant">
    <IndexArticleCardLink
      class="aspect-square p-8 md:aspect-[3/2] lg:aspect-square"
      :variant="variant"
      :tiltRollModifier="5"
      :slug="slug"
      :isMain="true"
      :image="image"
      :tags="tags"
    >
      <template #title>
        <IndexArticleCardTitle class="text-2xl sm:mb-4 sm:text-4xl md:text-6xl xl:w-3/4">
          {{ title }}
        </IndexArticleCardTitle>
      </template>

      <template #date>
        <IndexArticleCardDate :date="date" />
      </template>

      <template #description>
        <p v-if="description != null" class="text-base">
          {{ description }}
        </p>
      </template>
    </IndexArticleCardLink>
  </li>
</template>

<script setup lang="ts">
import IndexArticleCardDate from './IndexArticleCardDate.vue';
import IndexArticleCardLink from './IndexArticleCardLink.vue';
import { type IndexArticleCardProps } from './IndexArticleCardProps';
import IndexArticleCardTitle from './IndexArticleCardTitle.vue';

const {
  variant = 'peach',

  date,
  image = null,
  slug,
  title,
  description,
  tags = [],
} = defineProps<IndexArticleCardProps>();
</script>

<style scoped></style>
