<template>
  <li class="perspective-normal">
    <IndexArticleCardLink
      class="aspect-[2/1] h-full w-full p-8 md:aspect-square md:p-4 lg:aspect-auto lg:p-8"
      :variant="variant"
      :tiltRollModifier="10"
      :slug="slug"
      :image="image"
      :tags="tags"
    >
      <template #title>
        <IndexArticleCardTitle class="text-xl lg:text-2xl">
          {{ title }}
        </IndexArticleCardTitle>
      </template>

      <template #date>
        <IndexArticleCardDate :date="date" />
      </template>

      <template #description>
        <p v-if="description != null" class="text-sm">
          {{ description }}
        </p>
      </template>
    </IndexArticleCardLink>
  </li>
</template>

<script setup lang="ts">
import type { ArticleDocumentData } from '~~/prismicio-types';
import IndexArticleCardDate from './IndexArticleCardDate.vue';
import IndexArticleCardLink from './IndexArticleCardLink.vue';
import type { IndexArticleCardProps } from './IndexArticleCardProps';
import IndexArticleCardTitle from './IndexArticleCardTitle.vue';

const {
  variant = 'peach',

  date,
  image = null,
  slug,
  title,
  description,
  tags = [],
} = defineProps<
  IndexArticleCardProps & {
    image?: ArticleDocumentData['main_image'];
  }
>();
</script>
