<script setup lang="ts">
import { Body, Head, NuxtLayout, NuxtPage, Title } from '#components';
import PageFooter from './components/footer/PageFooter.vue';
import PageHeader from './components/header/PageHeader.vue';
</script>

<template>
  <Head>
    <Title>thoang.me Blog</Title>
    <Body class="bg-peach-light text-lavender-dark transition-colors dark:bg-lavender-dark dark:text-peach-light" />
  </Head>

  <PageHeader />

  <div class="flex min-h-dvh flex-col justify-between">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <PageFooter />
  </div>
</template>
