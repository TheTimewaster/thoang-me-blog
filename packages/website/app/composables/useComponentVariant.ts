import { tw } from '#imports';
import { computed, unref, type MaybeRef } from 'vue';
import type { ArticleDocumentData } from '~~/prismicio-types';

export const COLOR_VARIANTS = ['peach', 'lavender'];
export type BaseColorVariant = (typeof COLOR_VARIANTS)[number];
export const TAG_VARIANTS = ['vue', 'dev', 'other'];
export type ArticleTagVariant = (typeof TAG_VARIANTS)[number];
export type ComponentColorVariant = BaseColorVariant | ArticleTagVariant;

export const VARIANT_BG: Record<ComponentColorVariant, string> = {
  peach: 'bg-peach',
  lavender: 'bg-lavender',
  vue: tw`bg-gradient-to-br from-emerald-400 to-cyan-400`,
  dev: tw`from-peach bg-gradient-to-br to-red-300`,
  other: tw`from-lavender bg-gradient-to-br to-purple-700`,
};

const VARIANT_TEXT: Record<ComponentColorVariant, string> = {
  peach: 'text-lavender-dark',
  lavender: 'text-peach-light',
  vue: tw`text-lavender-dark`,
  dev: tw`text-lavender-dark`,
  other: tw`text-peach-light`,
};

export default (
  variant: MaybeRef<BaseColorVariant>,
  tags: MaybeRef<ArticleDocumentData['tags']>,
  includeText = false,
) => {
  const color = computed(() => {
    const tagsValue = unref(tags);
    const index = tagsValue.findIndex((tag) => TAG_VARIANTS.includes(tag.tag as ArticleTagVariant));
    if (index >= 0) {
      const tagVariant = tagsValue[index].tag as ArticleTagVariant;

      if (includeText) {
        return `${VARIANT_BG[tagVariant]} ${VARIANT_TEXT[tagVariant]}`;
      }

      return VARIANT_BG[tagVariant];
    }

    const variantValue = unref(variant);
    const bg = VARIANT_BG[variantValue];
    const text = VARIANT_TEXT[variantValue];

    return includeText ? (`${bg} ${text}` as const) : bg;
  });

  return color;
};
