import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { SERVICE_PAGES } from '@/lib/servicePages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Filmagem de Formatura em SP: Colação, Jantar e Baile',
  description:
    'Filmagem de colação de grau, jantar e baile de formatura em São Paulo, como complemento da fotografia, com vídeo de melhores momentos e entrega digital.',
  path: '/servicos/filmagem-formatura/',
})

export default function Page() {
  return <ServicePageTemplate data={SERVICE_PAGES['filmagem-formatura']} />
}
