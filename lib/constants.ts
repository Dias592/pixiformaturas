export const BUSINESS = {
  name: 'Pixi Formaturas',
  slogan: 'Fotógrafo de Formatura Escolar e Universitária · São Paulo',
  headline: 'Sua turma merece Fotos que Emocionam para sempre',
  // TODO: avaliar remoção — BUSINESS.description não é consumida em nenhum lugar do código (verificado 24/nov/2026)
  description:
    'Especialistas em fotografia de formatura escolar e universitária, com produção audiovisual complementar, em São Paulo desde 2015. Cobertura completa para 9º ano, 3º ano do Ensino Médio, colação de grau universitária, fotos de turma, ensaio externo, filmagem e álbum digital. Atendemos todas as zonas da cidade.',
  url: 'https://www.pixiformaturas.com.br',
  whatsapp: '5511998964797',
  whatsappMsg:
    'Olá! Vim pelo site e gostaria de um orçamento para fotografia de formatura.',
  email: 'contato@pixiformaturas.com.br',
  instagram: 'https://www.instagram.com/pixiformaturas',
  city: 'São Paulo',
  state: 'SP',
  country: 'BR',
  address: 'São Paulo - SP',
  // TODO: preencher CNPJ oficial (rodapé e taxID do JSON-LD só aparecem quando preenchido)
  cnpj: '',
  foundingYear: 2015,
  logoUrl: '/images/pixi-formaturas-logo.png',
  ogImage: '/images/og-pixi-formaturas.jpg',
}

export const whatsappLink = (msg?: string) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
    msg || BUSINESS.whatsappMsg
  )}`

export const SERVICES = [
  {
    slug: 'fotos-de-turma',
    name: 'Fotos de Turma',
    shortName: 'Fotos de Turma',
    title: 'Fotos de Turma de Formatura em SP',
    h1: 'Fotos de Turma de Formatura em São Paulo',
    description:
      'Ensaio fotográfico criativo e descontraído que captura a união da turma. Ideal para 9º ano e 3º ano do Ensino Médio. Realizamos em locações internas e externas escolhidas pela turma.',
    tags: ['9º Ano', '3º Médio', 'Ensaio Externo', 'Estúdio'],
    cover: '/images/servicos/fotos-de-turma-capa.jpg',
  },
  {
    slug: 'colacao-de-grau',
    name: 'Colação de Grau',
    shortName: 'Colação de Grau',
    title: 'Fotógrafo para Colação de Grau Oficial em SP',
    h1: 'Fotógrafo para Colação de Grau em São Paulo',
    description:
      'Cobertura fotográfica completa da cerimônia oficial de colação de grau, registrando cada momento solene com discrição e qualidade profissional.',
    tags: ['Cerimônia Oficial', 'Universidade', 'Discrição'],
    cover: '/images/servicos/colacao-de-grau-capa.jpg',
  },
  {
    slug: 'colacao-festiva',
    name: 'Colação Festiva',
    shortName: 'Colação Festiva',
    title: 'Fotógrafo para Colação Festiva e Baile de Gala SP',
    h1: 'Fotógrafo para Colação Festiva em São Paulo',
    description:
      'Cobertura fotográfica completa do baile de gala e da festa de formatura. Registramos cada abraço e emoção com sensibilidade e espontaneidade — do jantar de gala à pista de dança.',
    tags: ['Baile de Gala', 'Jantar Gala', 'Festa Formatura'],
    cover: '/images/servicos/colacao-festiva-capa.jpg',
  },
  {
    slug: 'jantar-baile-de-gala',
    name: 'Jantar e Baile de Gala',
    shortName: 'Baile de Gala',
    title: 'Fotógrafo para Jantar de Gala e Baile de Formatura SP',
    h1: 'Fotógrafo para Jantar de Gala e Baile de Formatura',
    description:
      'Registro completo do jantar de gala e do baile de formatura, com fotos espontâneas e posadas que eternizam a festa de encerramento da turma.',
    tags: ['Jantar de Gala', 'Baile', 'Festa'],
    cover: '/images/servicos/jantar-baile-capa.jpg',
  },
  {
    slug: 'ensaio-personalizado',
    name: 'Ensaio Personalizado',
    shortName: 'Ensaio Personalizado',
    title: 'Ensaio Personalizado de Formatura em SP',
    h1: 'Ensaio Personalizado de Turma em São Paulo',
    description:
      'Ensaio fotográfico personalizado para a turma, com conceito e locação definidos junto à comissão de formatura, criando um registro único e autêntico.',
    tags: ['Personalizado', 'Conceito', 'Locação Externa'],
    cover: '/images/servicos/ensaio-personalizado-capa.jpg',
  },
  {
    slug: 'ensaio-externo',
    name: 'Ensaio Externo',
    shortName: 'Ensaio Externo',
    title: 'Ensaio Externo de Formatura em SP',
    h1: 'Ensaio Externo de Formatura em São Paulo',
    description:
      'Ensaio fotográfico ao ar livre no Museu do Ipiranga (Museu Paulista da USP), locação pública e gratuita com cenário histórico monumental e luz natural.',
    tags: ['Ar Livre', 'Luz Natural', 'Museu do Ipiranga'],
    cover: '/images/servicos/ensaio-externo-capa.jpg',
  },
  {
    slug: 'ensaio-meio-medico',
    name: 'Ensaio de Meio de Curso e Meio Médico',
    shortName: 'Meio Médico',
    title: 'Ensaio de Meio de Curso e Meio Médico em SP',
    h1: 'Ensaio de Meio de Curso e Meio Médico em São Paulo',
    description:
      'Ensaio fotográfico de meio de curso para turmas de Medicina e da área da saúde, na faculdade, em locação externa ou em estúdio.',
    tags: ['Medicina', 'Meio de Curso', 'Ensaio'],
  },
  {
    slug: 'photo-day',
    name: 'Photo Day Exclusivo',
    shortName: 'Photo Day',
    title: 'Photo Day de Formatura Escolar em SP',
    h1: 'Photo Day Exclusivo de Formatura em São Paulo',
    description:
      'Um dia inteiro dedicado exclusivamente à turma, com diferentes cenários, looks e poses para criar um álbum completo e diversificado.',
    tags: ['Dia Exclusivo', 'Múltiplos Cenários', 'Turma'],
    cover: '/images/servicos/photo-day-capa.jpg',
  },
  {
    slug: 'pre-eventos',
    name: 'Pré-Eventos Memoráveis',
    shortName: 'Pré-Eventos',
    title: 'Pré-Eventos de Formatura em SP',
    h1: 'Pré-Eventos Memoráveis de Formatura em São Paulo',
    description:
      'Cobertura fotográfica de pré-eventos da formatura, como chá de turma, encontros da comissão e celebrações que antecedem a colação de grau.',
    tags: ['Pré-Evento', 'Chá de Turma', 'Comissão'],
    cover: '/images/servicos/pre-eventos-capa.jpg',
  },
  {
    slug: 'culto-missa-formatura',
    name: 'Culto e Missa de Formatura',
    shortName: 'Culto e Missa',
    title: 'Fotografia de Culto e Missa de Formatura em SP',
    h1: 'Fotografia de Culto e Missa de Formatura',
    description:
      'Cobertura fotográfica discreta de missas e cultos de formatura, com equipamento para pouca luz e filmagem como complemento.',
    tags: ['Celebração Religiosa', 'Discrição', 'Pouca Luz'],
  },
  {
    slug: 'internato-clinica',
    name: 'Fotografia de Internato e Clínica',
    shortName: 'Internato e Clínica',
    title: 'Fotografia de Internato e Clínica para Formandos de Medicina',
    h1: 'Fotografia de Internato e Clínica para Formandos de Medicina',
    description:
      'Registro fotográfico do internato e do ciclo clínico para formandos de Medicina, com ensaios temáticos conforme a autorização da instituição.',
    tags: ['Medicina', 'Internato', 'Ensaio Temático'],
  },
  {
    slug: 'filmagem-formatura',
    name: 'Filmagem de Formatura',
    shortName: 'Filmagem',
    title: 'Filmagem de Formatura em SP: Colação, Jantar e Baile',
    h1: 'Filmagem de Formatura em SP: Colação, Jantar e Baile',
    description:
      'Filmagem de colação de grau, jantar e baile como complemento da fotografia, com vídeo de melhores momentos e entrega digital.',
    tags: ['Vídeo', 'Complemento', 'Melhores Momentos'],
  },
  {
    slug: 'identificacao-personalizada',
    name: 'Identificação Personalizada',
    shortName: 'Reconhecimento Facial',
    title: 'Identificação Personalizada em Fotos de Formatura SP',
    h1: 'Identificação Personalizada em Fotografia de Formatura',
    description:
      'Tecnologia de reconhecimento facial que identifica automaticamente cada aluno nas fotos, facilitando a busca de imagens individuais na galeria digital.',
    tags: ['Reconhecimento Facial', 'Tecnologia', 'Praticidade'],
    cover: '/images/servicos/identificacao-personalizada-capa.jpg',
  },
  {
    slug: 'solucoes-digitais',
    name: 'Soluções Digitais para Fotografia de Formatura',
    shortName: 'Soluções Digitais',
    title: 'Soluções Digitais para Fotografia de Formatura SP',
    h1: 'Soluções Digitais para Fotografia de Formatura',
    description:
      'Plataformas digitais completas para entrega, organização e compartilhamento das fotos de formatura, integradas com reconhecimento facial e download em alta resolução.',
    tags: ['Plataforma', 'Integração', 'Galeria Digital'],
    cover: '/images/servicos/solucoes-digitais-capa.jpg',
  },
  {
    slug: 'album-impresso',
    name: 'Álbum Impresso Personalizado',
    shortName: 'Álbum Impresso',
    title: 'Álbum Impresso de Formatura Personalizado SP',
    h1: 'Álbum Impresso Personalizado de Formatura',
    description:
      'Álbum físico personalizado por turma, com design exclusivo, papel fotográfico de alta qualidade e acabamento premium.',
    tags: ['Físico', 'Personalizado', 'Premium'],
    cover: '/images/servicos/album-impresso-capa.jpg',
  },
]

export const FOOTER_SERVICES = [
  'Fotografia Profissional de Formaturas',
  'Cobertura Fotográfica de Formatura',
  'Fotos de Turma',
  'Colação de Grau — Oficial e Festiva',
  'Jantar de Gala e Baile de Gala',
  'Ensaio Personalizado da Turma',
  'Ensaio Externo de Formatura',
  'Ensaio de Meio de Curso e Meio Médico',
  'Photo Day Exclusivo',
  'Pré-Eventos Memoráveis',
  'Culto e Missa de Formatura',
  'Fotografia de Internato e Clínica',
  'Filmagem de Formatura',
  'Identificação Personalizada (reconhecimento facial)',
  'Soluções Digitais para Fotografia de Formatura',
  'Álbum Impresso Personalizado por Turma',
]

export const DIFERENCIAIS = [
  {
    number: '01',
    icon: '🏆',
    title: 'Especialistas em formatura escolar e universitária',
    text: 'Experiência com colégios e faculdades de São Paulo — do 9º ano à colação de grau universitária. Conhecemos cada detalhe do protocolo e da dinâmica de formaturas escolares e universitárias.',
  },
  {
    number: '02',
    icon: '🔗',
    title: 'Álbum digital com galeria online',
    text: 'Galeria online em alta resolução, com link de download e compartilhamento para toda a turma. Entrega em até 30 dias corridos após o evento.',
  },
  {
    number: '03',
    icon: '💳',
    title: 'Parcelamento em até 12X',
    text: 'Facilitamos o pagamento para a comissão de formatura com parcelamento no cartão. Orçamento personalizado por escola, turma e pacote.',
  },
  {
    number: '04',
    icon: '📍',
    title: 'Atendemos todas as zonas de SP',
    text: 'Zona Sul, Zona Norte, Zona Leste, Zona Oeste e Grande São Paulo. Levamos toda a estrutura fotográfica até o colégio ou locação escolhida.',
  },
  {
    number: '05',
    icon: '🤫',
    title: 'Cobertura discreta em cerimônias',
    text: 'Atuação silenciosa em colações oficiais e cerimônias religiosas, sem interferir no protocolo, com equipamento profissional.',
  },
]

export const HOME_FAQ = [
  {
    question: 'Quais tipos de formatura a Pixi Formaturas atende?',
    answer:
      'Atendemos todos os níveis escolares: 9º ano do Ensino Fundamental, 3º ano do Ensino Médio, e colações de grau universitárias. Cobrimos fotos de turma, ensaio externo, colação oficial, colação festiva e baile de gala.',
  },
  {
    question: 'A Pixi Formaturas atende escolas públicas?',
    answer:
      'Sim. Atendemos escolas públicas e particulares em toda São Paulo e Grande SP, com orçamento personalizado para cada escola, turma e pacote.',
  },
  {
    question: 'Qual o prazo de entrega das fotos de formatura?',
    answer:
      'As fotos tratadas em alta resolução são entregues em até 30 dias corridos após o evento, em galeria online com acesso por link compartilhado com a turma, reconhecimento facial e download ilimitado durante 90 dias. Para álbuns impressos personalizados, o prazo estimado de produção e entrega é de 30 a 45 dias a partir da aprovação da diagramação pela comissão.',
  },
  {
    question: 'Como funciona o orçamento e quanto custa a fotografia de formatura?',
    answer:
      'O valor é definido em um orçamento personalizado, conforme o número de alunos e os eventos escolhidos: ensaio, colação e baile. A contratação é feita diretamente pela comissão, com parcelamento em até 12x no cartão de crédito e com todos os valores detalhados previamente no orçamento. O deslocamento não está incluído por padrão: o valor depende da localidade da turma e é informado no orçamento. [Solicite o seu](/contato/).',
  },
  {
    question: 'O que é o reconhecimento facial nas fotos de formatura?',
    answer:
      'É uma tecnologia que identifica automaticamente cada aluno nas fotos, permitindo que cada formando encontre todas as suas imagens de forma fácil e rápida na galeria digital.',
  },
  {
    question: 'Quais regiões de São Paulo a Pixi Formaturas atende?',
    answer:
      'Atendemos todas as zonas de São Paulo (Sul, Norte, Leste, Oeste e Centro) e toda a Grande SP: Guarulhos, Osasco, ABC Paulista, Mogi das Cruzes e região. Levamos toda a estrutura fotográfica até o local.',
  },
  {
    question: 'É possível parcelar a fotografia de formatura?',
    answer:
      'Sim. Facilitamos o pagamento para a comissão de formatura com parcelamento em até 12x no cartão de crédito. O orçamento é personalizado por escola, turma e pacote contratado.',
  },
  {
    question: 'Com quanto tempo de antecedência devo contratar o fotógrafo?',
    answer:
      'Recomendamos contratar com pelo menos 3 a 6 meses de antecedência, especialmente para formaturas de fim de ano (outubro–dezembro), quando a agenda se esgota rapidamente.',
  },
  {
    question: 'A Pixi Formaturas faz cobertura discreta em cerimônias religiosas?',
    answer:
      'Sim. Nossa equipe tem experiência em atuação silenciosa e discreta em colações oficiais e cerimônias religiosas, sem interferir no protocolo, utilizando equipamento profissional adequado para ambientes com restrição de flash ou movimentação.',
  },
]

export const ZONAS_SP = [
  {
    zona: 'Zona Sul',
    bairros: [
      'Ipiranga',
      'Saúde',
      'Jabaquara',
      'Campo Limpo',
      'Capão Redondo',
      "M'Boi Mirim",
      'Parelheiros',
      'Cidade Dutra',
      'Vila Mariana',
      'Moema',
      'Brooklin',
      'Santo Amaro',
      'Interlagos',
    ],
  },
  {
    zona: 'Zona Norte',
    bairros: [
      'Santana',
      'Tucuruvi',
      'Jaçanã',
      'Tremembé',
      'Pirituba',
      'Perus',
      'Casa Verde',
      'Limão',
      'Mandaqui',
    ],
  },
  {
    zona: 'Zona Leste',
    bairros: [
      'Penha',
      'Mooca',
      'Tatuapé',
      'Vila Prudente',
      'Sapopemba',
      'Itaquera',
      'São Mateus',
      'Guaianases',
      'Ermelino Matarazzo',
      'Cidade Tiradentes',
    ],
  },
  {
    zona: 'Zona Oeste',
    bairros: [
      'Lapa',
      'Pinheiros',
      'Butantã',
      'Perdizes',
      'Vila Leopoldina',
      'Jaguaré',
      'Morumbi',
      'Itaim Bibi',
    ],
  },
  {
    zona: 'Centro',
    bairros: ['República', 'Sé', 'Bela Vista', 'Liberdade', 'Santa Cecília', 'Consolação'],
  },
  {
    zona: 'Grande SP',
    bairros: [
      'Guarulhos',
      'Osasco',
      'Mogi das Cruzes',
      'Suzano',
      'Santo André',
      'São Caetano do Sul',
      'São Bernardo do Campo',
      'Diadema',
      'Mauá',
      'Ribeirão Pires',
    ],
  },
]

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Solicite o orçamento pelo WhatsApp',
    text: 'Entre em contato e conte sobre a sua turma, escola e tipo de evento.',
  },
  {
    step: '02',
    title: 'Reunião de alinhamento com a comissão',
    text: 'Definimos juntos os detalhes do pacote, datas e locações.',
  },
  {
    step: '03',
    title: 'Dia da fotografia — estrutura completa no local',
    text: 'Nossa equipe leva todo o equipamento profissional até o colégio ou locação.',
  },
  {
    step: '04',
    title: 'Álbum digital entregue em galeria online',
    text: 'Galeria online em alta resolução com link de download para toda a turma.',
  },
]
