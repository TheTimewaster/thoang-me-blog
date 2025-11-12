<template>
  <div
    class="bg-peach-light text-lavender-dark dark:bg-lavender-dark dark:text-peach-light rounded-full px-2 py-1 text-xs font-bold"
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
