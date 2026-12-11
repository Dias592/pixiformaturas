import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import ServicesGrid from '@/components/ServicesGrid'
import DiferenciaisSection from '@/components/DiferenciaisSection'
import PortfolioGallery from '@/components/PortfolioGallery'
import HowItWorksSection from '@/components/HowItWorksSection'
import FAQSection from '@/components/FAQSection'
import CoberturaMapa from '@/components/CoberturaMapa'
import CTASection from '@/components/CTASection'
import GuiasComissaoSection from '@/components/GuiasComissaoSection'
import SchemaOrg from '@/components/SchemaOrg'
import { BUSINESS, HOME_FAQ } from '@/lib/constants'
import { howToSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Pixi Formaturas | Fotografia de Formatura em SP e ABC',
  description:
    'Empresa de fotografia de formatura em SP, ABC e Grande SP desde 2015. Cobertura para 9º ano, Terceirão e faculdade com álbum digital e 12x. Peça orçamento.',
  path: '/',
})

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="bg-bg py-12">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-lg leading-relaxed text-textMuted">
            A <strong className="text-white">Pixi Formaturas</strong> é uma empresa especializada em{' '}
            <strong className="text-white">fotografia e filmagem de formaturas</strong> em{' '}
            <strong className="text-white">São Paulo, ABC Paulista e Grande SP</strong>, atuando{' '}
            <strong className="text-white">desde 2015</strong>. Realizamos ensaios de turma, colação de grau e
            baile de gala para 9º ano, Ensino Médio e universidades, com entrega digital em até 30 dias,
            reconhecimento facial e parcelamento em até 12x.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/formatura-sao-paulo/" className="chip hover:border-gold hover:text-gold transition-colors">
              Formatura em São Paulo
            </Link>
            <Link href="/formatura-grande-sp/" className="chip hover:border-gold hover:text-gold transition-colors">
              Formatura na Grande SP
            </Link>
            <Link href="/formatura-abc/" className="chip hover:border-gold hover:text-gold transition-colors">
              Formatura no ABC Paulista
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-bgCard py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-2">
            {[
              { value: 'Desde 2015', label: 'Cobrindo formaturas' },
              { value: 'Desde 2011', label: 'Ivan Dias, fotógrafo profissional' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-3xl font-bold text-gold md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-textMuted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesGrid />
      <DiferenciaisSection />
      <PortfolioGallery />
      <HowItWorksSection />
      {/* Seção de depoimentos removida em 24/nov/2026 — reativar quando houver reviews reais */}
      <GuiasComissaoSection includeEnsinoMedio />

      <FAQSection
        items={HOME_FAQ}
        schemaId={`${BUSINESS.url}/#faq`}
        eyebrow="Tire suas Dúvidas"
        title="Perguntas"
        highlight="frequentes"
      />
      <CoberturaMapa />
      <CTASection />
      <SchemaOrg schema={howToSchema()} />
    </>
  )
}
