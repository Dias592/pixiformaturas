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
// Artigos consolidados ou retirados (301 no .htaccess). Continuam contando na posição das capas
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
  { slug: 'empresa-de-formatura-vs-fotografo-independente', date: '2026-02-11' },
  { slug: 'empresa-formatura-completa-x-especializada', date: '2026-02-12' },
  { slug: 'empresa-de-formatura-pequena-vs-grande-agencia', date: '2026-02-15' },
  { slug: 'album-formatura-gratis', date: '2025-11-29' },
  { slug: 'o-que-perguntar-antes-de-contratar-fotografo-de-formatura', date: '2025-09-11' },
  { slug: 'avaliacoes-de-fotografos-de-formatura-como-pesquisar', date: '2025-10-11' },
  { slug: 'erros-comuns-ao-contratar-fotografo-de-formatura', date: '2025-10-14' },
  { slug: 'como-escolher-empresa-de-formatura-sp', date: '2026-02-13' },
  { slug: 'erros-contratar-empresa-de-formatura', date: '2026-02-14' },
  { slug: 'empresa-de-formatura-credenciada', date: '2026-02-16' },
  { slug: 'contrato-empresa-de-formatura-clausulas', date: '2026-02-17' },
  { slug: 'empresa-de-formatura-reclamacoes-evitar', date: '2026-02-18' },
  { slug: 'empresas-formatura-sao-paulo-comparativo-2026', date: '2026-02-19' },
  { slug: 'empresa-formatura-isenta-taxas', date: '2026-02-20' },
  { slug: 'contratar-empresa-formatura-ensino-medio-passo-a-passo', date: '2026-02-18' },
  { slug: 'comissao-formatura-ensino-medio-guia-organizacao', date: '2026-02-22' },
  { slug: 'perguntas-antes-contratar-fotografo-formatura', date: '2026-01-16' },
  { slug: 'como-contratar-empresa-fotografia-formatura-sp', date: '2026-01-25' },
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
