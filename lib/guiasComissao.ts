// Guias exibidos na seção de conteúdos (home e landings).
// Os rótulos são curtos de propósito: funcionam como texto âncora dos links internos.

export type GuiaLink = { slug: string; label: string }
export type GuiaGrupo = { titulo: string; guias: GuiaLink[] }

export const GUIAS_GERAIS: GuiaGrupo[] = [
  {
    titulo: 'Empresa de formatura',
    guias: [
      { slug: 'empresa-de-formatura-o-que-e', label: 'O que é uma empresa de formatura' },
      { slug: 'empresa-formatura-foco-fotografia', label: 'Empresa de formatura com foco em fotografia' },
    ],
  },
]

export const GUIAS_ENSINO_MEDIO: GuiaGrupo = {
  titulo: 'Formatura do Ensino Médio',
  guias: [
    { slug: 'empresas-de-formatura-ensino-medio-sp-guia', label: 'Guia de empresas de formatura para o Ensino Médio em SP' },
    { slug: 'empresa-formatura-terceirao-sp-completo', label: 'Empresa de formatura para o terceirão em SP' },
    { slug: 'empresas-formatura-ensino-medio-particular-sp', label: 'Empresas de formatura para Ensino Médio particular' },
    { slug: 'fotografia-formatura-ensino-medio-sp-tudo-saber', label: 'Fotografia de formatura no Ensino Médio em SP' },
  ],
}
