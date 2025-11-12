<template>
  <div class="relative">
    <Transition
      :enter-from-class="tw`-translate-x-8 opacity-0`"
      :enter-active-class="tw`transition-all`"
      :enter-to-class="tw`translate-x-0 opacity-100`"
      :leave-from-class="tw`translate-x-0 opacity-100`"
      :leave-active-class="tw`transition-all`"
      :leave-to-class="tw`-translate-x-8 opacity-0`"
      mode="out-in"
    >
      <!-- ic:round-chevron-left -->
      <svg
        v-if="!isMainPage"
        xmlns="http://www.w3.org/2000/svg"
        width="0.5em"
        height="1em"
        viewBox="0 0 12 24"
        class="absolute left-0 top-1/2 block -translate-y-1/2 text-3xl md:text-5xl"
      >
        <path
          fill="currentColor"
          d="M8.71 6.71a.996.996 0 0 0-1.41 0L2.71 11.3a.996.996 0 0 0 0 1.41l4.59 4.59a.996.996 0 1 0 1.41-1.41L4.83 12l3.88-3.88c.39-.39.38-1.03 0-1.41"
        />
      </svg>
    </Transition>

    <PageHeaderTitleTransition mode="out-in">
      <p
        class="leading-12 truncate transition-all"
        :key="pageHeaderTitle"
        :class="{
          [tw`ml-4 md:ml-8`]: !isMainPage,
          [tw`ml-0 delay-100`]: isMainPage,
        }"
      >
        {{ pageHeaderTitle }}
      </p>
    </PageHeaderTitleTransition>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import usePageHeaderState from '~/composables/usePageHeaderState';
import tw from '~/utils/tw';
import PageHeaderTitleTransition from './PageHeaderTitleTransition';

const route = useRoute();
const isMainPage = computed(() => {
  return route.name === 'index';
});

const pageHeaderTitle = usePageHeaderState();
</script>

<style scoped></style>
