import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { SERVICE_PAGES } from '@/lib/servicePages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Ensaio de Meio de Curso e Meio Médico em SP',
  description:
    'Ensaio fotográfico de meio de curso para turmas de Medicina e da área da saúde, na faculdade, em locação externa ou em estúdio. Orçamento personalizado.',
  path: '/servicos/ensaio-meio-medico/',
})

export default function Page() {
  return <ServicePageTemplate data={SERVICE_PAGES['ensaio-meio-medico']} />
}
