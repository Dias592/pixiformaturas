import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { SERVICE_PAGES } from '@/lib/servicePages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Fotografia de Internato e Clínica para Medicina',
  description:
    'Registro fotográfico do internato e do ciclo clínico para formandos de Medicina, com ensaios temáticos conforme a autorização da instituição.',
  path: '/servicos/internato-clinica/',
})

export default function Page() {
  return <ServicePageTemplate data={SERVICE_PAGES['internato-clinica']} />
}
