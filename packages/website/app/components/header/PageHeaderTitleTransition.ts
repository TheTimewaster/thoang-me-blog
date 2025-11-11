import { defineComponent, h, tw } from '#imports';
import { Transition, type TransitionProps } from 'vue';

export default defineComponent<TransitionProps>({
  setup(_, { slots }) {
    return () =>
      h(
        Transition,
        {
          enterFromClass: tw`translate-y-full`,
          enterActiveClass: tw`transition-transform duration-500 ease-in-out`,
          enterToClass: tw`translate-y-0`,
          leaveFromClass: tw`translate-y-0`,
          leaveActiveClass: tw`ease-out-in transition-transform duration-500`,
          leaveToClass: tw`-translate-y-full`,
        },
        {
          default: () => slots.default && slots.default(),
        },
      );
  },
});
