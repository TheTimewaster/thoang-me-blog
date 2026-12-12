<template>
  <header
    ref="header"
    class="header fixed top-0 right-0 left-0 z-10 flex items-center gap-4 p-4 text-lavender-dark backdrop-blur-(--header-blur) transition-all dark:text-peach-light"
    :class="{
      'bg-peach-light/20 dark:bg-lavender-extra-dark/20': scrollY > 0,
    }"
    :style="{
      '--header-blur': blurValue + 'px',
    }"
  >
    <PageLogo />

    <NuxtLink to="/" class="block flex-1 overflow-hidden" :class="{}">
      <PageHeaderTitle class="font-serif text-xl font-bold md:text-3xl" />
    </NuxtLink>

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
import PageLogo from '~~/ui/app/components/PageLogo.vue';
import PageHeaderTitle from './PageHeaderTitle.vue';
import ThemeToggler from './ThemeToggler.vue';

const header = useTemplateRef<HTMLElement>('header');

const { y: scrollY } = useScroll(window, {});
const blurValue = computed(() => {
  return `${Math.min(scrollY.value / 10, 64)}`;
});
</script>

<style scoped></style>
