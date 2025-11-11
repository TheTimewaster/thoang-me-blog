<template>
  <header
    ref="header"
    class="header backdrop-blur-(--header-blur) text-lavender-dark dark:text-peach-light fixed left-0 right-0 top-0 z-10 flex items-center gap-4 transition-all"
    :class="{
      'bg-peach-light/20 dark:bg-lavender-extra-dark/20': scrollY > 0,
    }"
    :style="{
      '--header-blur': blurValue + 'px',
    }"
  >
    <div class="flex max-w-full flex-1 items-center p-4 lg:flex-auto lg:gap-4">
      <PageLogo />

      <NuxtLink to="/" class="block overflow-hidden font-serif text-xl font-bold lg:text-3xl" :class="{}">
        <PageHeaderTitle />
      </NuxtLink>
    </div>

    <div class="flex gap-4 px-4">
      <ClientOnly>
        <ThemeToggler />
      </ClientOnly>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ClientOnly } from '#components';
import { useScroll } from '@vueuse/core';
import { computed, useTemplateRef } from 'vue';
import PageLogo from '~/components/common/PageLogo.vue';
import PageHeaderTitle from './PageHeaderTitle.vue';
import ThemeToggler from './ThemeToggler.vue';

const header = useTemplateRef<HTMLElement>('header');

const { y: scrollY } = useScroll(window, {});
const blurValue = computed(() => {
  return `${Math.min(scrollY.value / 10, 64)}`;
});
</script>

<style scoped></style>
