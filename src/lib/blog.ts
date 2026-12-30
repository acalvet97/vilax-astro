/**
 * Blog helpers: queries over the WordPress-backed collections and the static
 * paths of every blog URL (archive, category archives, posts) per locale.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { locales, type Locale } from '../i18n/config';
import { buildPath, getRoutePath, PAGE_SEGMENT, routes, type Alternate } from '../i18n/routes';
import { resolveImage, type ImageSource } from './wp/mocks/images';

export const POSTS_PER_PAGE = 15;
/** Posts in InsightsCarousel, as in Figma ("1 / 6"). */
export const CAROUSEL_COUNT = 6;

/** WordPress default categories ("Sin categoría"…) are never shown. */
const EXCLUDED_CATEGORY = /^(sin-categoria|sin-categorizar|uncategorized)/;

export type Post = CollectionEntry<'posts'>;
export type Category = CollectionEntry<'categories'>;

/** Author of a post, as the lists, cards and article show them. */
export type Byline = {
  name: string;
  jobTitle?: string;
  /** First paragraph of the biography. */
  bio?: string;
  /** Gravatar URL (a file with mock data). */
  photo?: ImageSource;
};

export type PostCard = {
  title: string;
  path: string;
  date: Date;
  readingMinutes: number;
  category?: { name: string; path: string };
  author?: Byline;
};

/** Posts of a locale, newest first. */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => p.data.locale === locale);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Visible categories of a post (default category excluded). */
export async function getPostCategories(post: Post): Promise<Category[]> {
  const entries = await Promise.all(post.data.categories.map((ref) => getEntry(ref)));
  return entries.filter((c): c is Category => !!c && !EXCLUDED_CATEGORY.test(c.data.slug));
}

/** Categories of a locale that have at least one post, alphabetically. */
export async function getBlogCategories(locale: Locale, posts: Post[]): Promise<Category[]> {
  const used = new Set(posts.flatMap((p) => p.data.categories.map((ref) => ref.id)));
  const categories = await getCollection(
    'categories',
    (c) => c.data.locale === locale && used.has(c.id) && !EXCLUDED_CATEGORY.test(c.data.slug),
  );
  return categories.sort((a, b) => a.data.name.localeCompare(b.data.name, locale));
}

export async function getPostByline(post: Post): Promise<Byline | undefined> {
  const author = post.data.author && (await getEntry(post.data.author));
  if (!author) return undefined;
  const { name, jobTitle, bio, photo } = author.data;
  return { name, jobTitle, bio: bio.trim().split(/\n+/)[0] || undefined, photo: photo ? resolveImage(photo) : undefined };
}

export async function toPostCard(post: Post): Promise<PostCard> {
  const [[category], author] = await Promise.all([getPostCategories(post), getPostByline(post)]);
  return {
    title: post.data.title,
    path: post.data.path,
    date: post.data.date,
    readingMinutes: post.data.readingMinutes,
    category: category && { name: category.data.name, path: category.data.path },
    author,
  };
}

/** Up to `count` related posts: same category first, then the most recent. */
export function getRelatedPosts(post: Post, all: Post[], count = CAROUSEL_COUNT): Post[] {
  const others = all.filter((p) => p.id !== post.id);
  const categoryIds = new Set(post.data.categories.map((c) => c.id));
  const sameCategory = others.filter((p) => p.data.categories.some((c) => categoryIds.has(c.id)));
  const rest = others.filter((p) => !sameCategory.includes(p));
  return [...sameCategory, ...rest].slice(0, count);
}

/** Path of page `n` of a paginated archive whose first page is `basePath`. */
export function pagePath(basePath: string, n: number): string {
  return n <= 1 ? basePath : `${basePath}${PAGE_SEGMENT}/${n}/`;
}

// ---------- Static paths ----------

export type ArchiveProps = {
  template: 'archive';
  locale: Locale;
  posts: Post[];
  /** Posts in all the pages. */
  total: number;
  page: number;
  totalPages: number;
  basePath: string;
  categories: Category[];
  category?: Category;
  alternates: Alternate[];
};

export type PostProps = {
  template: 'post';
  locale: Locale;
  post: Post;
  related: Post[];
  alternates: Alternate[];
};

type BlogPath = { params: { path: string }; props: ArchiveProps | PostProps };

const toParam = (path: string) => path.replace(/^\/+|\/+$/g, '');

/** Every page of a paginated archive: basePath, basePath/page/2/… (alternates only on page 1). */
function archivePaths(
  posts: Post[],
  basePath: string,
  shared: Pick<ArchiveProps, 'locale' | 'categories' | 'category'>,
  alternates: Alternate[],
): BlogPath[] {
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  return Array.from({ length: totalPages }, (_, i) => ({
    params: { path: toParam(pagePath(basePath, i + 1)) },
    props: {
      template: 'archive',
      ...shared,
      posts: posts.slice(i * POSTS_PER_PAGE, (i + 1) * POSTS_PER_PAGE),
      total: posts.length,
      page: i + 1,
      totalPages,
      basePath,
      alternates: i === 0 ? alternates : [],
    },
  }));
}

/** Every blog URL, for src/pages/[...path].astro. */
export async function getBlogPaths(): Promise<BlogPath[]> {
  const paths: BlogPath[] = [];
  const postsByLocale = new Map<Locale, Post[]>();
  for (const locale of locales) postsByLocale.set(locale, await getPosts(locale));

  // Locales with a blog (production has no Catalan blog).
  const blogLocales = locales.filter((l) => postsByLocale.get(l)!.length > 0);
  const blogAlternates = blogLocales.map((l) => ({ locale: l, path: getRoutePath('blog', l) }));

  // Fixed Astro routes a post slug must not collide with.
  const reserved = new Set(locales.flatMap((l) => Object.values(routes).map((r) => buildPath(l, r[l]))));

  for (const locale of blogLocales) {
    const posts = postsByLocale.get(locale)!;
    const categories = await getBlogCategories(locale, posts);

    // Blog archive: /insights/, /insights/page/2/…
    paths.push(...archivePaths(posts, getRoutePath('blog', locale), { locale, categories }, blogAlternates));

    // Category archives: /category/seo/, /category/seo/page/2/…
    for (const category of categories) {
      const categoryPosts = posts.filter((p) => p.data.categories.some((c) => c.id === category.id));
      paths.push(
        ...archivePaths(categoryPosts, category.data.path, { locale, categories, category }, category.data.translations),
      );
    }

    // Posts: /<slug>/, /en/<slug>/
    for (const post of posts) {
      if (reserved.has(post.data.path)) {
        throw new Error(`Post "${post.data.title}" (${locale}) uses the reserved URL ${post.data.path}. Change its slug in WordPress.`);
      }
      paths.push({
        params: { path: toParam(post.data.path) },
        props: {
          template: 'post',
          locale,
          post,
          related: getRelatedPosts(post, posts),
          alternates: post.data.translations,
        },
      });
    }
  }

  // Keep only alternates that point to a page we actually generate
  // (e.g. a category translated in WP but without posts in that language).
  const generated = new Set(paths.map((p) => `/${p.params.path}/`));
  for (const { props } of paths) {
    props.alternates = props.alternates.filter((a) => generated.has(a.path));
  }
  return paths;
}
