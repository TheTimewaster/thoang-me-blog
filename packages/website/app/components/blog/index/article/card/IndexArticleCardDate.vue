<template>
  <div
    class="rounded-full bg-peach-light px-2 py-1 text-xs font-bold text-lavender-dark dark:bg-lavender-dark dark:text-peach-light"
  >
    <NuxtTime :datetime="date" year="numeric" month="2-digit" day="2-digit" locale="de-DE" />
  </div>
</template>

<script setup lang="ts">
import { NuxtTime } from '#components';

const { date } = defineProps<{
  date: Date | string;
}>();
</script>

<style scoped></style>
