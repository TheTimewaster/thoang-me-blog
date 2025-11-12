<template>
  <NuxtLayout name="article-layout">
    <template v-if="articleData != null">
      <Head>
        <Title>{{ articleData.meta_title }}</Title>
        <Meta name="description" :content="articleData.meta_description" />
        <!-- preload main image -->
        <Link
          v-if="articleData.main_image?.url"
          rel="preload"
          :href="articleData.main_image.url"
          as="image"
          type="image/webp"
        />
      </Head>
      <ArticleHeader ref="header" class="3xl:w-3/4 mt-22 mx-auto 2xl:mt-36 2xl:w-5/6" :article-doc="articleDoc" />

      <ArticleContent class="mx-auto my-16 max-w-screen-md md:my-24" :article-doc="articleDoc" />
    </template>
    <template v-else-if="error">
      <p>Whoops! Something went wrong. Please try again later.</p>
    </template>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { Head, Link, Meta, Title } from '#components';
import { computed, useAsyncData, usePrismic } from '#imports';
import type { Client } from '@prismicio/client';
import { useRoute } from 'vue-router';
import ArticleContent from '~/components/blog/article/ArticleContent.vue';
import ArticleHeader from '~/components/blog/article/ArticleHeader.vue';
import type { AllDocumentTypes, ArticleDocument } from '~~/prismicio-types';

const { params } = useRoute();

const {
  client,
}: {
  client: Client<AllDocumentTypes>;
} = usePrismic();
const { data: articleDoc, error } = await useAsyncData<ArticleDocument>(`[article-slug-${params.slug}]`, () =>
  client.getByUID('article', params.slug as string, {}),
);

const articleData = computed(() => {
  if (articleDoc.value == null) return null;

  return articleDoc.value.data;
});
</script>
