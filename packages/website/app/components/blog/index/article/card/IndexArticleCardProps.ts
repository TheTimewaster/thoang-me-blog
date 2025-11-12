import { type ComponentColorVariant } from '~/composables/useComponentVariant';
import type { ArticleDocumentData } from '~~/prismicio-types';

export type IndexArticleCardProps = {
  variant?: ComponentColorVariant;

  title: string;
  description?: string;
  image?: ArticleDocumentData['main_image'];
  date?: string;
  slug: string;
  tags?: ArticleDocumentData['tags'];
};
