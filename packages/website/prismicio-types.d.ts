import type * as prismic from '@prismicio/client';

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };

type PickContentRelationshipFieldData<
  TRelationship extends
    | prismic.CustomTypeModelFetchCustomTypeLevel1
    | prismic.CustomTypeModelFetchCustomTypeLevel2
    | prismic.CustomTypeModelFetchGroupLevel1
    | prismic.CustomTypeModelFetchGroupLevel2,
  TData extends Record<
    string,
    prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone
  >,
  TLang extends string,
> =
  // Content relationship fields
  | {
      [
        TSubRelationship in Extract<
          TRelationship['fields'][number],
          prismic.CustomTypeModelFetchContentRelationshipLevel1
        > as TSubRelationship['id']
      ]: ContentRelationshipFieldWithData<TSubRelationship['customtypes'], TLang>;
    } &
      // Group
      {
        [
          TGroup in Extract<
            TRelationship['fields'][number],
            prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
          > as TGroup['id']
        ]: TData[TGroup['id']] extends prismic.GroupField<infer TGroupData>
          ? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
          : never;
      } &
      // Other fields
      {
        [TFieldKey in Extract<TRelationship['fields'][number], string>]: TFieldKey extends keyof TData
          ? TData[TFieldKey]
          : never;
      };

type ContentRelationshipFieldWithData<
  TCustomType extends
    | readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[]
    | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
  TLang extends string = string,
> = {
  [ID in Exclude<TCustomType[number], string>['id']]: prismic.ContentRelationshipField<
    ID,
    TLang,
    PickContentRelationshipFieldData<
      Extract<TCustomType[number], { id: ID }>,
      Extract<prismic.Content.AllDocumentTypes, { type: ID }>['data'],
      TLang
    >
  >;
}[Exclude<TCustomType[number], string>['id']];

/**
 * Item in *Article → Tags*
 */
export interface ArticleDocumentDataTagsItem {
  /**
   * Tag field in *Article → Tags*
   *
   * - **Field Type**: Select
   * - **Placeholder**: Tag
   * - **API ID Path**: article.tags[].tag
   * - **Documentation**: https://prismic.io/docs/fields/select
   */
  tag: prismic.SelectField<
    'dev' | 'css' | 'typescript' | 'vue' | 'travel' | 'food' | 'photography' | 'music' | 'games' | 'other'
  >;
}

type ArticleDocumentDataSlicesSlice = CodeSlice | GallerySlice | ContentSlice;

/**
 * Content for Article documents
 */
interface ArticleDocumentData {
  /**
   * Title field in *Article*
   *
   * - **Field Type**: Text
   * - **Placeholder**: Title for the article
   * - **API ID Path**: article.title
   * - **Tab**: Main
   * - **Documentation**: https://prismic.io/docs/fields/text
   */
  title: prismic.KeyTextField;

  /**
   * Main Image field in *Article*
   *
   * - **Field Type**: Image
   * - **Placeholder**: *None*
   * - **API ID Path**: article.main_image
   * - **Tab**: Main
   * - **Documentation**: https://prismic.io/docs/fields/image
   */
  main_image: prismic.ImageField<'big-thumbnail' | 'small-thumbnail'>;

  /**
   * Tags field in *Article*
   *
   * - **Field Type**: Group
   * - **Placeholder**: *None*
   * - **API ID Path**: article.tags[]
   * - **Tab**: Main
   * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
   */
  tags: prismic.GroupField<Simplify<ArticleDocumentDataTagsItem>>;

  /**
   * Location field in *Article*
   *
   * - **Field Type**: GeoPoint
   * - **Placeholder**: *None*
   * - **API ID Path**: article.location
   * - **Tab**: Main
   * - **Documentation**: https://prismic.io/docs/fields/geopoint
   */
  location: prismic.GeoPointField;

  /**
   * Slice Zone field in *Article*
   *
   * - **Field Type**: Slice Zone
   * - **Placeholder**: *None*
   * - **API ID Path**: article.slices[]
   * - **Tab**: Main
   * - **Documentation**: https://prismic.io/docs/slices
   */
  slices: prismic.SliceZone<ArticleDocumentDataSlicesSlice> /**
   * Meta Title field in *Article*
   *
   * - **Field Type**: Text
   * - **Placeholder**: A title of the page used for social media and search engines
   * - **API ID Path**: article.meta_title
   * - **Tab**: SEO & Metadata
   * - **Documentation**: https://prismic.io/docs/fields/text
   */;
  meta_title: prismic.KeyTextField;

  /**
   * Meta Description field in *Article*
   *
   * - **Field Type**: Text
   * - **Placeholder**: A brief summary of the page
   * - **API ID Path**: article.meta_description
   * - **Tab**: SEO & Metadata
   * - **Documentation**: https://prismic.io/docs/fields/text
   */
  meta_description: prismic.KeyTextField;

  /**
   * Meta Image field in *Article*
   *
   * - **Field Type**: Image
   * - **Placeholder**: *None*
   * - **API ID Path**: article.meta_image
   * - **Tab**: SEO & Metadata
   * - **Documentation**: https://prismic.io/docs/fields/image
   */
  meta_image: prismic.ImageField<never>;
}

/**
 * Article document from Prismic
 *
 * - **API ID**: `article`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ArticleDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<
  Simplify<ArticleDocumentData>,
  'article',
  Lang
>;

export type AllDocumentTypes = ArticleDocument;

/**
 * Primary content in *Code → Default → Primary*
 */
export interface CodeSliceDefaultPrimary {
  /**
   * Language field in *Code → Default → Primary*
   *
   * - **Field Type**: Select
   * - **Placeholder**: js, ts, vue, etc.
   * - **API ID Path**: code.default.primary.language
   * - **Documentation**: https://prismic.io/docs/fields/select
   */
  language: prismic.SelectField<'ts' | 'vue' | 'css' | 'js' | 'tsx' | 'jsx'>;

  /**
   * Code field in *Code → Default → Primary*
   *
   * - **Field Type**: Rich Text
   * - **Placeholder**: Place code here...
   * - **API ID Path**: code.default.primary.code
   * - **Documentation**: https://prismic.io/docs/fields/rich-text
   */
  code: prismic.RichTextField;

  /**
   * Filename field in *Code → Default → Primary*
   *
   * - **Field Type**: Text
   * - **Placeholder**: enter a filename
   * - **API ID Path**: code.default.primary.filename
   * - **Documentation**: https://prismic.io/docs/fields/text
   */
  filename: prismic.KeyTextField;
}

/**
 * Default variation for Code Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CodeSliceDefault = prismic.SharedSliceVariation<'default', Simplify<CodeSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Code*
 */
type CodeSliceVariation = CodeSliceDefault;

/**
 * Code Shared Slice
 *
 * - **API ID**: `code`
 * - **Description**: Code
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CodeSlice = prismic.SharedSlice<'code', CodeSliceVariation>;

/**
 * Primary content in *Content → Default → Primary*
 */
export interface ContentSliceDefaultPrimary {
  /**
   * text field in *Content → Default → Primary*
   *
   * - **Field Type**: Rich Text
   * - **Placeholder**: Content block
   * - **API ID Path**: content.default.primary.text
   * - **Documentation**: https://prismic.io/docs/fields/rich-text
   */
  text: prismic.RichTextField;
}

/**
 * Default variation for Content Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceDefault = prismic.SharedSliceVariation<'default', Simplify<ContentSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Content*
 */
type ContentSliceVariation = ContentSliceDefault;

/**
 * Content Shared Slice
 *
 * - **API ID**: `content`
 * - **Description**: Content
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSlice = prismic.SharedSlice<'content', ContentSliceVariation>;

/**
 * Item in *Gallery → Default → Primary → Images*
 */
export interface GallerySliceDefaultPrimaryImagesItem {
  /**
   * Image field in *Gallery → Default → Primary → Images*
   *
   * - **Field Type**: Image
   * - **Placeholder**: *None*
   * - **API ID Path**: gallery.default.primary.images[].image
   * - **Documentation**: https://prismic.io/docs/fields/image
   */
  image: prismic.ImageField<'thumbnail'>;

  /**
   * Caption field in *Gallery → Default → Primary → Images*
   *
   * - **Field Type**: Text
   * - **Placeholder**: *None*
   * - **API ID Path**: gallery.default.primary.images[].caption
   * - **Documentation**: https://prismic.io/docs/fields/text
   */
  caption: prismic.KeyTextField;
}

/**
 * Primary content in *Gallery → Default → Primary*
 */
export interface GallerySliceDefaultPrimary {
  /**
   * Images field in *Gallery → Default → Primary*
   *
   * - **Field Type**: Group
   * - **Placeholder**: *None*
   * - **API ID Path**: gallery.default.primary.images[]
   * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
   */
  images: prismic.GroupField<Simplify<GallerySliceDefaultPrimaryImagesItem>>;
}

/**
 * Default variation for Gallery Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GallerySliceDefault = prismic.SharedSliceVariation<'default', Simplify<GallerySliceDefaultPrimary>, never>;

/**
 * Slice variation for *Gallery*
 */
type GallerySliceVariation = GallerySliceDefault;

/**
 * Gallery Shared Slice
 *
 * - **API ID**: `gallery`
 * - **Description**: Gallery
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GallerySlice = prismic.SharedSlice<'gallery', GallerySliceVariation>;

declare module '@prismicio/client' {
  interface CreateClient {
    (repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
  }

  interface CreateWriteClient {
    (repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
  }

  interface CreateMigration {
    (): prismic.Migration<AllDocumentTypes>;
  }

  namespace Content {
    export type {
      ArticleDocument,
      ArticleDocumentData,
      ArticleDocumentDataTagsItem,
      ArticleDocumentDataSlicesSlice,
      AllDocumentTypes,
      CodeSlice,
      CodeSliceDefaultPrimary,
      CodeSliceVariation,
      CodeSliceDefault,
      ContentSlice,
      ContentSliceDefaultPrimary,
      ContentSliceVariation,
      ContentSliceDefault,
      GallerySlice,
      GallerySliceDefaultPrimaryImagesItem,
      GallerySliceDefaultPrimary,
      GallerySliceVariation,
      GallerySliceDefault,
    };
  }
}
