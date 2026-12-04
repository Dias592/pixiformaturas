import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { SERVICE_PAGES } from '@/lib/servicePages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Fotografia de Culto e Missa de Formatura em SP',
  description:
    'Cobertura fotográfica discreta de missa e culto de formatura em São Paulo, com equipamento para pouca luz e filmagem como complemento.',
  path: '/servicos/culto-missa-formatura/',
})

export default function Page() {
  return <ServicePageTemplate data={SERVICE_PAGES['culto-missa-formatura']} />
}
