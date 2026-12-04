import { LOCAL_POSTS } from './blog/local-posts'
import { INFO_POSTS } from './blog/info-posts'
import { SEO_POSTS_1 } from './blog/seo-posts-1'
import { SEO_POSTS_2 } from './blog/seo-posts-2'
import { SEO_POSTS_3 } from './blog/seo-posts-3'
import { SEO_POSTS_4 } from './blog/seo-posts-4'
import { SEO_POSTS_5 } from './blog/seo-posts-5'
import { SEO_POSTS_6 } from './blog/seo-posts-6'
import { SEO_POSTS_7 } from './blog/seo-posts-7'
import { SEO_POSTS_8 } from './blog/seo-posts-8'
import { SEO_POSTS_9 } from './blog/seo-posts-9'
import { SEO_POSTS_10 } from './blog/seo-posts-10'
import { EMPRESA_POSTS_1 } from './blog/posts-empresa-formatura-1'
import { EMPRESA_POSTS_2 } from './blog/posts-empresa-formatura-2'
import { POSTS_ENSINO_MEDIO_1 } from './blog/posts-ensino-medio-1'
import { POSTS_ENSINO_MEDIO_2 } from './blog/posts-ensino-medio-2'
import { POSTS_ENSINO_MEDIO_3 } from './blog/posts-ensino-medio-3'
import type { BlogPost, ContentBlock } from './blog/types'

export type { BlogPost, ContentBlock }

const ALL_POSTS: BlogPost[] = [
  ...LOCAL_POSTS,
  ...INFO_POSTS,
  ...SEO_POSTS_1,
  ...SEO_POSTS_2,
  ...SEO_POSTS_3,
  ...SEO_POSTS_4,
  ...SEO_POSTS_5,
  ...SEO_POSTS_6,
  ...SEO_POSTS_7,
  ...SEO_POSTS_8,
  ...SEO_POSTS_9,
  ...SEO_POSTS_10,
  ...EMPRESA_POSTS_1,
  ...EMPRESA_POSTS_2,
  ...POSTS_ENSINO_MEDIO_1,
  ...POSTS_ENSINO_MEDIO_2,
  ...POSTS_ENSINO_MEDIO_3,
]

// Posição fixa de cada artigo, por ordem de publicação (mais antigo primeiro; empate de data → slug).
// Define qual foto do pool ilustra o artigo (ver getPostImage), de forma idêntica em todo build e
// também no navegador. Artigos novos têm data mais recente e entram no fim, sem deslocar os existentes.
// Artigos consolidados (301 no .htaccess). Continuam contando na posição das capas
// para que a foto dos demais artigos não mude.
const CONSOLIDADOS: { slug: string; date: string }[] = [
  { slug: 'formatura-sao-paulo-fotografia', date: '2025-12-12' },
  { slug: 'fotografo-de-formatura-santo-andre', date: '2025-11-05' },
  { slug: 'fotografo-formatura-osasco', date: '2026-02-04' },
  { slug: 'fotografo-formatura-guarulhos', date: '2026-02-02' },
  { slug: 'fotografo-formatura-vila-mariana-sp', date: '2026-02-08' },
  { slug: 'fotografo-formatura-universitaria-zona-sul-sp', date: '2026-01-11' },
  { slug: 'fotografo-colacao-grau-sp', date: '2025-11-19' },
  { slug: 'fotografo-de-formatura-sp', date: '2025-11-08' },
  { slug: 'fotografo-formatura-grande-sp', date: '2026-02-05' },
]

const COVER_RANK = new Map(
  [...ALL_POSTS, ...CONSOLIDADOS]
    .sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug))
    .map((p, i) => [p.slug, i] as const),
)

export const BLOG_POSTS: BlogPost[] = ALL_POSTS.map((p) => ({ ...p, coverRank: COVER_RANK.get(p.slug) })).sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
)

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const inCategory = BLOG_POSTS.filter((p) => p.category === post.category)
  const idx = inCategory.findIndex((p) => p.slug === post.slug)
  if (idx === -1 || inCategory.length <= 1) return []
  const results: BlogPost[] = []
  for (let i = 1; results.length < count && i < inCategory.length; i++) {
    results.push(inCategory[(idx + i) % inCategory.length])
  }
  return results
}
