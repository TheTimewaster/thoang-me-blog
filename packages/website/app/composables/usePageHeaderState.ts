import { useState } from '#app';
import { watch } from 'vue';
import { useRoute } from 'vue-router';

export default () => {
  const state = useState('pageHeaderTitle', () => 'Blog');

  const route = useRoute();

  // reset to 'Blog' when navigating to home page
  watch(
    () => route.name,
    () => {
      if (route.name === 'index') {
        state.value = 'Blog';
      }
    },
  );

  return state;
};
