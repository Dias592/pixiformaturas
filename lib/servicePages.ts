import type { ServicePageData } from '@/components/ServicePageTemplate'
import {
  BAILE_DE_GALA_IMAGES,
  COLACAO_DE_GRAU_IMAGES,
  ENSAIO_EXTERNO_IMAGES,
  ESTUDIO_IMAGES,
  FOTOS_DE_TURMA_IMAGES,
  HOME_HERO_IMAGES,
} from './galleryImages'

// Histórico de depoimentos:
// 2026-11-24: removidos os 12 depoimentos "Comissão de Formatura — X · Zona Y"
// por não serem autorizados (auditoria 23/nov/2026).
// Reativar quando tivermos reviews reais com nome identificável (presidente
// da comissão, escola e ano). Template já suporta via campo testimonial opcional.
export const SERVICE_PAGES: Record<string, ServicePageData> = {
  'fotos-de-turma': {
    slug: 'fotos-de-turma',
    name: 'Fotos de Turma',
    h1: 'Fotos de Turma de Formatura em São Paulo',
    intro: [
      'As fotos de turma são o registro mais marcante da formatura: um ensaio fotográfico criativo e descontraído que captura a união da turma em um único momento, para sempre.',
      'A Pixi Formaturas realiza fotos de turma de formatura para 9º ano e 3º ano do Ensino Médio em São Paulo, em locações internas e externas escolhidas pela própria turma, com equipamento profissional e direção de poses para deixar todo mundo à vontade.',
    ],
    body: [
      'Sabemos que reunir uma turma inteira para um ensaio fotográfico não é tarefa simples. Por isso, nossa equipe trabalha com planejamento detalhado junto à comissão de formatura, definindo o melhor horário, a locação ideal e a logística para que todos os alunos participem sem complicação.',
      'O ensaio de fotos de turma pode ser realizado dentro do próprio colégio, aproveitando espaços marcantes como o pátio, a quadra ou a fachada, ou em locações externas como parques, mirantes e espaços urbanos de São Paulo. Também oferecemos a opção de ensaio em estúdio fotográfico profissional, com fundo neutro e iluminação controlada, para um resultado ainda mais sofisticado.',
      'Cada sessão é conduzida por fotógrafos especializados em fotografia escolar, que sabem como organizar grupos grandes, sugerir poses naturais e captar tanto fotos formais — para o álbum oficial da turma — quanto registros espontâneos, cheios de emoção e descontração.',
      'Além das fotos em grupo, realizamos também fotos individuais e por grupos menores de amigos, perfeitas para os formandos compartilharem nas redes sociais e guardarem como lembrança pessoal da formatura.',
      'Todas as imagens passam por um cuidadoso processo de seleção e tratamento profissional antes de serem entregues na galeria digital, com reconhecimento facial para que cada aluno encontre rapidamente todas as fotos em que aparece.',
      'Se a sua turma está organizando a formatura do 9º ano ou do 3º ano do Ensino Médio em São Paulo, a Pixi Formaturas tem a experiência necessária para transformar esse momento em registros que vão durar para sempre.',
    ],
    included: [
      'Ensaio fotográfico de turma com fotógrafo profissional especializado',
      'Direção de poses para fotos formais e espontâneas',
      'Opção de locação interna (escola), externa (locações ao ar livre) ou estúdio',
      'Fotos individuais e em pequenos grupos',
      'Tratamento profissional de todas as imagens selecionadas',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Alinhamento com a comissão',
        text: 'Definimos juntos a data, locação e estilo do ensaio de fotos de turma.',
      },
      {
        title: 'Dia do ensaio',
        text: 'Nossa equipe leva toda a estrutura até o local combinado e conduz a sessão.',
      },
      {
        title: 'Seleção e tratamento',
        text: 'As melhores fotos passam por edição profissional antes da entrega.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'A turma recebe o link da galeria com reconhecimento facial.',
      },
    ],
    faqs: [
      {
        question: 'Quanto tempo dura o ensaio de fotos de turma?',
        answer:
          'A duração varia conforme o tamanho da turma e o número de locações, mas geralmente leva de 2 a 4 horas para garantir fotos em grupo, individuais e por pequenos grupos.',
      },
      {
        question: 'Podemos escolher mais de uma locação para as fotos de turma?',
        answer:
          'Sim. É possível combinar diferentes cenários, como pátio da escola, locações externas e até estúdio, dependendo do pacote contratado.',
      },
      {
        question: 'As fotos de turma servem para o 9º ano e o Ensino Médio?',
        answer:
          'Sim. Atendemos formaturas do 9º ano do Ensino Fundamental e do 3º ano do Ensino Médio, adaptando o estilo do ensaio para cada faixa etária.',
      },
      {
        question: 'É possível tirar fotos individuais além das fotos de turma?',
        answer:
          'Sim. Além das fotos em grupo, realizamos fotos individuais e por grupos de amigos durante o mesmo ensaio.',
      },
    ],
    galleryAlts: [
      'Fotos de turma de formatura do 9º ano em São Paulo - Pixi Formaturas',
      'Ensaio de turma do 3º ano do Ensino Médio - Pixi Formaturas',
      'Fotos de turma em locação externa - São Paulo - Pixi Formaturas',
      'Fotos de turma em estúdio fotográfico - Pixi Formaturas',
    ],
    galleryImages: FOTOS_DE_TURMA_IMAGES.slice(0, 4),
  },

  'colacao-de-grau': {
    slug: 'colacao-de-grau',
    name: 'Colação de Grau',
    h1: 'Fotógrafo para Colação de Grau em São Paulo',
    intro: [
      'A colação de grau é a cerimônia oficial que marca a conclusão do curso, seja no Ensino Médio ou na universidade, e exige um fotógrafo experiente que conheça o protocolo do evento.',
      'A Pixi Formaturas oferece cobertura fotográfica completa para colação de grau em São Paulo, registrando cada momento solene — da entrada dos formandos à entrega de diplomas — com discrição e qualidade profissional.',
    ],
    body: [
      'Contratar um fotógrafo para colação de grau exige mais do que apenas saber tirar boas fotos: é preciso entender o protocolo da cerimônia, respeitar os momentos de silêncio e posicionar-se estrategicamente para não interferir na solenidade.',
      'A Pixi Formaturas tem ampla experiência em colações de grau oficiais, tanto do Ensino Médio quanto de cursos universitários e técnicos. Conhecemos a dinâmica de auditórios, igrejas, teatros e centros de eventos, e sabemos exatamente onde posicionar os fotógrafos para capturar os melhores ângulos sem atrapalhar o andamento da cerimônia.',
      'Nossa cobertura inclui o registro da entrada da turma, juramento, discursos de paraninfo, professores homenageados e patronos, entrega simbólica de diplomas, e os momentos de emoção da plateia — familiares e amigos acompanhando esse marco importante.',
      'Para colações de grau universitárias, também cobrimos os bastidores: a preparação dos formandos com beca e capelo, fotos em grupo antes da cerimônia, e registros espontâneos de comemoração logo após a entrega simbólica dos diplomas.',
      'Toda a cobertura é realizada com equipamento profissional full-frame, adequado para ambientes com pouca luz e restrição de flash, garantindo fotos de alta qualidade mesmo em auditórios e igrejas com iluminação reduzida.',
      'Se a sua turma está se formando no Ensino Médio ou concluindo a graduação em São Paulo, conte com a Pixi Formaturas para registrar a colação de grau com a discrição e o profissionalismo que esse momento merece.',
    ],
    extraSection: {
      title: 'Colação de Grau Universitária em São Paulo',
      text: 'Cobrimos cerimônias de colação de grau de faculdades e universidades em toda São Paulo e Grande SP. Jantar de gala, cerimônia oficial no palco, entrega de diploma e festa — registramos cada momento com discrição e qualidade.',
    },
    included: [
      'Cobertura fotográfica completa da cerimônia oficial de colação de grau',
      'Registro de bastidores: preparação dos formandos com beca e capelo',
      'Fotos da entrega simbólica de diplomas e momentos de homenagem',
      'Cobertura discreta, sem interferir no protocolo da cerimônia',
      'Equipamento profissional adequado para ambientes com pouca luz',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Visita técnica ou briefing do local',
        text: 'Avaliamos o espaço da cerimônia para planejar o posicionamento da equipe.',
      },
      {
        title: 'Cobertura dos bastidores',
        text: 'Registramos a preparação dos formandos antes da cerimônia oficial.',
      },
      {
        title: 'Cobertura da cerimônia',
        text: 'Fotografamos discretamente todos os momentos da colação de grau.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'Álbum digital disponibilizado em galeria online, com reconhecimento facial.',
      },
    ],
    faqs: [
      {
        question: 'Vocês conhecem o protocolo de colação de grau universitária?',
        answer:
          'Sim. Temos experiência com colações de grau de diversas universidades e instituições de ensino técnico em São Paulo, e conhecemos os momentos-chave de cada cerimônia.',
      },
      {
        question: 'É possível contratar fotógrafo apenas para a colação de grau, sem o baile?',
        answer:
          'Sim. Nossos pacotes são personalizados e podem incluir apenas a cobertura da cerimônia oficial de colação de grau, conforme a necessidade da turma.',
      },
      {
        question: 'Vocês fazem cobertura discreta em igrejas e cerimônias religiosas?',
        answer:
          'Sim. Nossa equipe tem experiência em atuação silenciosa em colações realizadas em igrejas e cerimônias religiosas, sem uso de flash ou movimentação que atrapalhe.',
      },
      {
        question: 'Os bastidores da preparação dos formandos também são fotografados?',
        answer:
          'Sim. Cobrimos a preparação com beca e capelo, fotos em grupo antes da cerimônia e os momentos de comemoração logo após a entrega dos diplomas.',
      },
    ],
    galleryAlts: [
      'Cerimônia de colação de grau universitária em São Paulo - Pixi Formaturas',
      'Entrega de diploma na colação de grau - Pixi Formaturas',
      'Bastidores de formandos com beca e capelo - Pixi Formaturas',
      'Colação de grau do Ensino Médio em São Paulo - Pixi Formaturas',
    ],
    galleryImages: COLACAO_DE_GRAU_IMAGES.slice(0, 4),
  },

  'colacao-festiva': {
    slug: 'colacao-festiva',
    name: 'Colação Festiva',
    h1: 'Fotógrafo para Colação Festiva em São Paulo',
    intro: [
      'A colação festiva é o momento de celebração da turma, geralmente realizada em conjunto com o jantar de gala e o baile de formatura, e merece uma cobertura fotográfica espontânea e cheia de emoção.',
      'A Pixi Formaturas realiza cobertura fotográfica completa de colação festiva em São Paulo, registrando cada abraço, cada brinde e cada momento de descontração da turma — do jantar de gala à pista de dança.',
    ],
    body: [
      'Diferente da cerimônia oficial, a colação festiva tem um clima mais leve e descontraído, e exige um fotógrafo capaz de transitar entre registros posados e momentos espontâneos, sem perder nenhum instante importante da festa.',
      'Nossa equipe acompanha toda a programação da colação festiva: a chegada dos formandos e convidados, o jantar de gala, os discursos emocionantes, as homenagens a professores e paraninfos, e claro, a festa que se segue, com música, dança e celebração.',
      'Sabemos que cada turma tem sua própria identidade, e por isso buscamos capturar a espontaneidade de cada grupo — as risadas, os abraços, as lágrimas de emoção e a alegria de comemorar o fim de uma etapa importante da vida escolar ou universitária.',
      'Trabalhamos com equipamento profissional adaptado para ambientes de festa, com pouca luz e muito movimento, garantindo fotos nítidas mesmo na pista de dança ou durante momentos de grande agitação.',
      'A cobertura pode incluir um ou mais fotógrafos, dependendo do tamanho do evento e da quantidade de ambientes a serem cobertos simultaneamente — por exemplo, salão principal e área externa.',
      'Se a sua turma está planejando uma colação festiva inesquecível em São Paulo, conte com a Pixi Formaturas para registrar cada momento com sensibilidade, qualidade técnica e muita energia.',
    ],
    included: [
      'Cobertura fotográfica completa da colação festiva',
      'Registro do jantar de gala e discursos de homenagem',
      'Fotos espontâneas da festa, pista de dança e celebração',
      'Equipamento adaptado para ambientes com pouca luz e movimento',
      'Possibilidade de mais de um fotógrafo para eventos grandes',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Planejamento da cobertura',
        text: 'Alinhamos com a comissão a programação completa do evento.',
      },
      {
        title: 'Cobertura do jantar de gala',
        text: 'Registramos discursos, homenagens e os primeiros momentos da festa.',
      },
      {
        title: 'Cobertura da festa',
        text: 'Acompanhamos a pista de dança e os momentos espontâneos da turma.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'Álbum digital disponibilizado em galeria online, com reconhecimento facial.',
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença entre colação de grau e colação festiva?',
        answer:
          'A colação de grau é a cerimônia oficial e solene de conclusão do curso, enquanto a colação festiva é o momento de celebração da turma, geralmente associado ao jantar de gala e ao baile.',
      },
      {
        question: 'A cobertura inclui o jantar de gala e o baile?',
        answer:
          'Sim. A cobertura de colação festiva normalmente inclui o jantar de gala, os discursos e a festa que se segue, com fotos espontâneas da pista de dança.',
      },
      {
        question: 'É possível contratar mais de um fotógrafo para o evento?',
        answer:
          'Sim. Para eventos grandes ou com múltiplos ambientes, oferecemos a opção de mais de um fotógrafo trabalhando simultaneamente.',
      },
      {
        question: 'As fotos da festa ficam boas mesmo com pouca luz?',
        answer:
          'Sim. Utilizamos equipamento profissional full-frame adaptado para ambientes escuros e com muito movimento, garantindo fotos nítidas e bem iluminadas.',
      },
    ],
    galleryAlts: [
      'Colação festiva de formatura em São Paulo - Pixi Formaturas',
      'Jantar de gala de formatura - Pixi Formaturas',
      'Festa de formatura na pista de dança - Pixi Formaturas',
      'Celebração de turma na colação festiva - Pixi Formaturas',
    ],
    galleryImages: BAILE_DE_GALA_IMAGES.slice(0, 4),
  },

  'jantar-baile-de-gala': {
    slug: 'jantar-baile-de-gala',
    name: 'Jantar e Baile de Gala',
    h1: 'Fotógrafo para Jantar de Gala e Baile de Formatura',
    intro: [
      'O jantar de gala e o baile de formatura são os eventos mais aguardados pela turma — uma noite de celebração que merece um registro fotográfico à altura.',
      'A Pixi Formaturas realiza a cobertura completa do jantar de gala e do baile de formatura em São Paulo, com fotos espontâneas e posadas que eternizam a festa de encerramento da turma.',
    ],
    body: [
      'Depois de meses ou anos de convivência, o jantar de gala e o baile de formatura representam o momento de celebrar tudo o que foi vivido. É uma noite de elegância, emoção e diversão — e cada detalhe merece ser registrado.',
      'Nossa cobertura começa com a chegada dos formandos e convidados, com fotos do hall de entrada, looks da noite e a decoração do espaço. Em seguida, acompanhamos o jantar, os brindes e os discursos emocionantes de despedida.',
      'Conforme a festa avança, nossa equipe se posiciona estrategicamente para capturar a energia do baile: a abertura da pista de dança, as coreografias preparadas pela turma, os momentos de descontração entre amigos e as homenagens especiais.',
      'Trabalhamos com iluminação e equipamento adequados para ambientes de festa — salões de eventos, casas noturnas ou espaços decorados — garantindo fotos nítidas mesmo com luzes coloridas e muito movimento.',
      'Além do registro fotográfico, é possível combinar a cobertura do baile com a do jantar de gala em um único pacote, otimizando custos e garantindo continuidade na narrativa visual da noite.',
      'Se a sua turma está organizando o jantar de gala e o baile de formatura em São Paulo, a Pixi Formaturas está pronta para transformar essa noite em lembranças visuais inesquecíveis.',
    ],
    included: [
      'Cobertura fotográfica do jantar de gala e do baile de formatura',
      'Registro da chegada, looks da noite e decoração do espaço',
      'Fotos de brindes, discursos e homenagens especiais',
      'Cobertura da pista de dança e momentos de celebração',
      'Equipamento adaptado para ambientes de festa com pouca luz',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Briefing do evento',
        text: 'Alinhamos horários, programação e pontos altos da festa com a comissão.',
      },
      {
        title: 'Cobertura da chegada e do jantar',
        text: 'Registramos looks, decoração, brindes e discursos.',
      },
      {
        title: 'Cobertura do baile',
        text: 'Acompanhamos a pista de dança e os momentos de celebração da turma.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'Álbum digital disponibilizado em galeria online, com reconhecimento facial.',
      },
    ],
    faqs: [
      {
        question: 'É possível contratar a cobertura apenas do baile, sem o jantar?',
        answer:
          'Sim. Os pacotes são personalizados e podem incluir apenas o baile, apenas o jantar de gala, ou ambos os eventos.',
      },
      {
        question: 'Vocês fotografam coreografias preparadas pela turma?',
        answer:
          'Sim. Coreografias e apresentações especiais são um dos destaques da cobertura do baile de formatura.',
      },
      {
        question: 'A cobertura inclui fotos posadas e espontâneas?',
        answer:
          'Sim. Combinamos fotos posadas — como retratos da turma e casais — com registros espontâneos da festa e da pista de dança.',
      },
      {
        question: 'O fotógrafo permanece até o fim da festa?',
        answer:
          'A duração da cobertura é definida no pacote contratado e pode incluir a festa até seu encerramento, conforme a necessidade da turma.',
      },
    ],
    galleryAlts: [
      'Baile de formatura em São Paulo - Pixi Formaturas',
      'Jantar de gala de formatura - Pixi Formaturas',
      'Pista de dança no baile de gala - Pixi Formaturas',
      'Coreografia de turma no baile de formatura - Pixi Formaturas',
    ],
    galleryImages: BAILE_DE_GALA_IMAGES.slice(11, 15),
  },

  'ensaio-personalizado': {
    slug: 'ensaio-personalizado',
    name: 'Ensaio Personalizado',
    h1: 'Ensaio Personalizado de Turma em São Paulo',
    intro: [
      'O ensaio personalizado é a oportunidade de criar um registro fotográfico único, com conceito e estilo definidos junto à comissão de formatura, refletindo a identidade da turma.',
      'A Pixi Formaturas desenvolve ensaios personalizados de formatura em São Paulo, planejando locação, figurino e direção criativa para entregar fotos autênticas e diferentes do convencional.',
    ],
    body: [
      'Cada turma tem uma história e uma personalidade própria, e o ensaio personalizado é o momento de traduzir isso em imagens. Pode ser um ensaio temático, inspirado em um filme, época ou estilo específico, ou simplesmente um ensaio com uma estética diferenciada, escolhida em conjunto com a comissão.',
      'Nosso processo começa com uma conversa criativa: entendemos o perfil da turma, o que eles gostariam de transmitir nas fotos e sugerimos conceitos, paletas de cores e locações que combinem com a proposta.',
      'A partir daí, definimos a locação ideal — pode ser um espaço urbano com grafites, um parque com vegetação exuberante, um mirante com vista para a cidade, ou até um estúdio com cenário montado especialmente para o ensaio.',
      'Durante a sessão, nossa equipe trabalha com direção de poses, iluminação natural ou artificial conforme o conceito, e atenção aos detalhes que tornam o ensaio único — desde acessórios até a movimentação do grupo.',
      'O resultado é uma galeria de fotos que foge do tradicional, com imagens que a turma vai adorar compartilhar nas redes sociais e guardar como lembrança de um momento especial e bem pensado.',
      'Se a sua turma quer um ensaio de formatura diferente de tudo o que já viu, a Pixi Formaturas está pronta para planejar e executar esse projeto em São Paulo, do conceito à entrega final.',
    ],
    extraSection: {
      title: 'Ensaio personalizado ou ensaio externo?',
      text: 'Se a turma já sabe que quer fotografar em um parque ou cenário urbano de São Paulo sem construir um conceito elaborado, o nosso serviço de ensaio externo é a opção mais direta. O ensaio personalizado vale a pena quando a turma quer ir além da locação e criar uma narrativa visual própria — um tema, uma época, uma estética específica — que pode, inclusive, acontecer em uma das locações externas que já usamos com frequência.',
    },
    included: [
      'Reunião criativa para definição de conceito e estilo do ensaio',
      'Sugestão e visita de locação personalizada',
      'Direção de poses e cenário alinhada ao conceito escolhido',
      'Fotógrafo especializado em ensaios criativos de formatura',
      'Tratamento de imagem alinhado à proposta visual do ensaio',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Reunião de conceito',
        text: 'Definimos junto à comissão o estilo, tema e locação do ensaio.',
      },
      {
        title: 'Planejamento da produção',
        text: 'Organizamos logística, figurino e cronograma do dia do ensaio.',
      },
      {
        title: 'Realização do ensaio',
        text: 'Nossa equipe executa a sessão com direção criativa completa.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'Álbum digital disponibilizado em galeria online, com reconhecimento facial.',
      },
    ],
    faqs: [
      {
        question: 'Quem define o conceito do ensaio personalizado?',
        answer:
          'O conceito é desenvolvido em conjunto com a comissão de formatura, a partir de uma conversa sobre o perfil e os interesses da turma.',
      },
      {
        question: 'É possível fazer um ensaio temático?',
        answer:
          'Sim. Ensaios temáticos, inspirados em filmes, épocas ou estilos específicos, são uma das opções de ensaio personalizado que oferecemos.',
      },
      {
        question: 'O ensaio personalizado pode ser feito em locação externa?',
        answer:
          'Sim. Sugerimos e visitamos locações externas em São Paulo que combinem com o conceito definido para o ensaio.',
      },
      {
        question: 'O ensaio personalizado substitui as fotos de turma tradicionais?',
        answer:
          'Pode complementar ou substituir, conforme a escolha da turma. Muitas turmas optam por ter os dois registros: o tradicional e o personalizado.',
      },
    ],
    galleryAlts: [
      'Ensaio personalizado de turma de formatura em São Paulo - Pixi Formaturas',
      'Ensaio temático de formatura - Pixi Formaturas',
      'Ensaio criativo de turma em locação externa - Pixi Formaturas',
      'Ensaio fotográfico personalizado - São Paulo - Pixi Formaturas',
    ],
    galleryImages: ENSAIO_EXTERNO_IMAGES.slice(0, 4),
  },

  'ensaio-externo': {
    slug: 'ensaio-externo',
    name: 'Ensaio Externo',
    h1: 'Ensaio Externo de Formatura em São Paulo',
    intro: [
      'O ensaio externo é o registro fotográfico da turma em locação ao ar livre, aproveitando luz natural e cenário histórico para criar fotos autênticas e diferentes das imagens tradicionais de estúdio.',
      'A Pixi Formaturas realiza os ensaios externos de formatura no Museu do Ipiranga (Museu Paulista da USP), nossa locação favorita em São Paulo, planejando o roteiro da sessão conforme o perfil da turma e o horário de luz ideal.',
    ],
    body: [
      'Diferente do ensaio personalizado — que parte de um conceito criativo e temático definido junto à comissão —, o ensaio externo tem como foco principal a locação em si: o cenário histórico, a luz do dia e a espontaneidade de fotografar fora de um ambiente controlado. É a opção certa para turmas que querem fotos descontraídas, com arquitetura monumental e jardins ao fundo, sem necessariamente construir um tema específico para a sessão.',
      'Nossa locação favorita para ensaios externos em São Paulo é o Museu do Ipiranga (Museu Paulista da USP), no bairro do Ipiranga, Zona Sul da cidade. Reaberto em 2022 após uma ampla restauração, o museu reúne arquitetura eclética do fim do século XIX, jardins simétricos, escadaria monumental e esculturas — cenários que dificilmente são encontrados juntos em um único lugar de São Paulo.',
      'Um dos diferenciais do Museu do Ipiranga é ser uma locação pública, com orientação sobre a visita durante o planejamento: a equipe ajuda a comissão a definir o dia, o horário e o ponto de encontro da sessão. Isso facilita a organização e a logística do ensaio da turma.',
      'O entorno do museu também é facilmente acessível a partir de todas as zonas de São Paulo e das cidades do ABC Paulista, o que facilita a logística no dia do ensaio — tanto para turmas da capital quanto para turmas de escolas e universidades da região metropolitana.',
      'Cada horário do dia realça de forma diferente a fachada monumental do museu: a luz da manhã incide diretamente sobre a escadaria e os jardins frontais, enquanto o fim da tarde — o chamado golden hour — banha a fachada eclética com um tom dourado que valoriza bastante os retratos individuais e as fotos em grupo.',
      'A logística do ensaio também é planejada com antecedência: por se tratar de uma locação pública, orientamos a comissão durante o planejamento sobre o melhor dia da semana e horário para evitar maior movimento de visitantes, além de definir ponto de encontro e tempo estimado de sessão.',
      'O resultado é uma galeria com fotos em grupo, retratos individuais e registros espontâneos da turma, sempre com a fachada monumental, os jardins ou a escadaria histórica como pano de fundo — um contraponto natural às fotos de estúdio e um complemento comum à cobertura de colação de grau e baile de gala.',
      'Do ponto de vista técnico, fotografar no Museu do Ipiranga exige um olhar diferente do trabalho em estúdio: a equipe precisa ler a luz disponível no momento — sol direto na fachada, sombra dos jardins, luz refletida na escadaria — e se adaptar rapidamente durante a sessão, já que a iluminação muda ao longo do horário e do deslocamento entre os pontos do museu. É um trabalho mais próximo da fotografia documental do que da fotografia de estúdio tradicional, com composição pensada a partir do que o cenário monumental oferece naquele momento específico.',
      'Recomendamos que a turma pense com antecedência no figurino do ensaio: cores que contrastam com a fachada clara e os jardins (tons mais escuros ou vibrantes, por exemplo) costumam se destacar melhor nas fotos. Sapatos confortáveis também fazem diferença, já que boa parte do ensaio envolve caminhar entre a fachada, os jardins e a escadaria do museu.',
      'O cenário do Museu do Ipiranga mantém o mesmo potencial fotográfico ao longo de todo o ano, já que depende mais da arquitetura monumental e dos jardins simétricos do que de vegetação sazonal — diferente de parques que variam bastante conforme a estação.',
      'O ensaio externo costuma ser contratado como parte de um pacote maior de fotografia de formatura, junto com a cobertura de colação de grau e do baile de gala, mas também pode ser combinado separadamente, conforme a necessidade da turma. Comissões que já fecharam pacote com a Pixi para outras etapas da formatura podem incluir o ensaio externo posteriormente, sem necessidade de recontratar toda a cobertura do zero.',
      'Se a sua turma já quer fotografar no Museu do Ipiranga ou tem dúvidas sobre como funciona a sessão no local, a Pixi Formaturas ajuda a planejar o roteiro completo do ensaio, do primeiro contato à entrega da galeria digital.',
      'Para mais detalhes sobre essa locação e referências de ensaios já realizados, veja também nosso guia completo [Ensaio de Formatura no Museu do Ipiranga em SP](/blog/ensaio-formatura-museu-do-ipiranga-sp/) e os artigos [Ensaio Externo de Formatura](/blog/ensaio-externo-formatura/) e [Ensaio Externo de Formatura em Parque de SP](/blog/ensaio-externo-formatura-parque-sp/).',
    ],
    extraSection: {
      title: 'Ensaio externo ou ensaio personalizado?',
      text: 'As duas opções são complementares, não concorrentes. O ensaio externo tem como ponto de partida a locação — o Museu do Ipiranga, com sua fachada monumental e luz natural — e funciona bem para turmas que querem fotos autênticas sem um tema elaborado. Já o ensaio personalizado parte de um conceito criativo definido com a comissão, podendo inclusive acontecer no mesmo museu como parte de uma proposta temática. Se a turma já sabe que quer fotografar no Museu do Ipiranga sem uma narrativa específica, o ensaio externo atende bem. Se a ideia é construir um conceito visual mais elaborado — inspirado em um filme, uma época ou uma estética específica —, vale conhecer também o nosso serviço de ensaio personalizado. Em caso de dúvida sobre qual serviço combina mais com a proposta da turma, nossa equipe ajuda a decidir durante a reunião inicial de planejamento.',
    },
    included: [
      'Reunião de planejamento para definição de horário e roteiro no Museu do Ipiranga',
      'Ensaio na fachada monumental, jardins e escadaria histórica do museu',
      'Fotógrafo especializado em ensaios ao ar livre',
      'Aproveitamento de luz natural, com horário definido conforme o museu',
      'Cobertura de fotos em grupo e retratos individuais',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Confirmação do horário',
        text: 'Definimos com a comissão o melhor horário de luz para a sessão no museu.',
      },
      {
        title: 'Planejamento do roteiro',
        text: 'Organizamos os pontos de fotografia dentro do museu e o tempo estimado.',
      },
      {
        title: 'Realização do ensaio',
        text: 'Nossa equipe fotografa a turma explorando os cenários do Museu do Ipiranga.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'Álbum digital disponibilizado em galeria online, com reconhecimento facial.',
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença entre ensaio externo e ensaio personalizado?',
        answer:
          'O ensaio externo tem foco na locação ao ar livre — o Museu do Ipiranga — sem necessariamente ter um tema elaborado. O ensaio personalizado parte de um conceito criativo definido junto à comissão, que também pode acontecer no museu.',
      },
      {
        question: 'Por que o Museu do Ipiranga é a locação recomendada para ensaio externo?',
        answer:
          'O Museu do Ipiranga (Museu Paulista da USP) é uma locação pública, com orientação sobre a visita durante o planejamento, e reúne fachada monumental, jardins amplos e escadaria histórica — além de fácil acesso a partir de todas as zonas de São Paulo e do ABC Paulista.',
      },
      {
        question: 'É preciso autorização para fotografar no Museu do Ipiranga?',
        answer:
          'As regras de uso do espaço são definidas pela instituição e podem mudar; por isso a Pixi orienta a comissão sobre a visita durante o planejamento, incluindo o melhor dia e horário para a sessão.',
      },
      {
        question: 'Quanto tempo dura o ensaio externo no Museu do Ipiranga?',
        answer:
          'Depende do tamanho da turma, mas a maioria das sessões dura entre 2 e 4 horas, incluindo fotos em grupo e retratos individuais pela fachada, jardins e escadaria do museu.',
      },
      {
        question: 'Qual o melhor horário para o ensaio no Museu do Ipiranga?',
        answer:
          'O início da manhã e o fim da tarde (golden hour) oferecem a luz mais suave e favorável para retratos, valorizando a fachada eclética e os jardins do museu.',
      },
      {
        question: 'O ensaio externo pode ser contratado separado do pacote de formatura?',
        answer:
          'Sim. Turmas que já contrataram outras coberturas com a Pixi (colação de grau, baile de gala) podem incluir o ensaio externo depois, e turmas que só querem esse serviço também podem contratá-lo isoladamente.',
      },
    ],
    galleryAlts: [
      'Ensaio externo de formatura no Museu do Ipiranga - Pixi Formaturas',
      'Ensaio de turma na fachada do Museu Paulista da USP - Pixi Formaturas',
      'Ensaio externo de formandos nos jardins do Museu do Ipiranga - Pixi Formaturas',
      'Ensaio fotográfico de formatura na escadaria do Museu do Ipiranga - Pixi Formaturas',
    ],
    galleryImages: ENSAIO_EXTERNO_IMAGES.slice(0, 8),
  },

  'photo-day': {
    slug: 'photo-day',
    name: 'Photo Day Exclusivo',
    h1: 'Photo Day Exclusivo de Formatura em São Paulo',
    intro: [
      'O Photo Day Exclusivo é um dia inteiro dedicado somente à turma, com diferentes cenários, looks e poses, criando um álbum completo e diversificado de fotos de formatura.',
      'A Pixi Formaturas organiza o Photo Day de formatura em São Paulo, planejando uma agenda completa de locações e momentos para que a turma tenha o máximo de variedade de fotos em um único evento.',
    ],
    body: [
      'Diferente de um ensaio tradicional, que costuma ter duração e locação limitadas, o Photo Day é pensado para ser uma experiência completa: um dia (ou parte dele) totalmente dedicado à produção fotográfica da turma.',
      'A proposta é simples — combinar diferentes ambientes, estilos e momentos em uma única data, otimizando a logística e garantindo uma cobertura muito mais ampla do que um ensaio convencional.',
      'Podemos planejar, por exemplo, um período da manhã em um cenário externo, com luz natural e clima descontraído, seguido de uma sessão em estúdio à tarde, com fotos mais elaboradas e iluminação controlada. Tudo isso com pausas para troca de looks e descanso da turma.',
      'O Photo Day também é uma ótima opção para turmas que querem registros para diferentes finalidades: fotos formais para o álbum oficial, fotos descontraídas para redes sociais e até fotos individuais para convites e lembranças personalizadas.',
      'Nossa equipe cuida de toda a logística do dia, incluindo cronograma, deslocamento entre locações (quando aplicável) e organização dos grupos, para que a experiência seja tranquila e produtiva para todos.',
      'Se a sua turma quer aproveitar ao máximo o dia de fotos da formatura, com variedade de cenários e estilos, o Photo Day Exclusivo da Pixi Formaturas é a escolha ideal em São Paulo.',
    ],
    included: [
      'Planejamento de cronograma completo para o dia de fotos',
      'Combinação de múltiplos cenários e estilos em uma única data',
      'Fotógrafo(s) dedicados exclusivamente à turma durante o Photo Day',
      'Organização de grupos e logística do dia',
      'Fotos formais, descontraídas e individuais',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Planejamento da agenda',
        text: 'Definimos os cenários, horários e estilos de fotos do dia.',
      },
      {
        title: 'Organização da logística',
        text: 'Preparamos cronograma, looks e organização dos grupos.',
      },
      {
        title: 'Execução do Photo Day',
        text: 'Nossa equipe acompanha a turma durante todo o dia de produção.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'Álbum digital disponibilizado em galeria online, com reconhecimento facial.',
      },
    ],
    faqs: [
      {
        question: 'O Photo Day dura o dia inteiro?',
        answer:
          'A duração é definida conforme o pacote contratado e pode abranger um período do dia ou o dia inteiro, dependendo da quantidade de cenários planejados.',
      },
      {
        question: 'É possível trocar de roupa durante o Photo Day?',
        answer:
          'Sim. O cronograma do Photo Day pode incluir pausas para troca de looks entre os diferentes cenários e estilos de fotos.',
      },
      {
        question: 'O Photo Day pode incluir locação externa e estúdio no mesmo dia?',
        answer:
          'Sim. Essa é uma das propostas do Photo Day: combinar diferentes ambientes, como locação externa e estúdio, em uma única data.',
      },
      {
        question: 'O Photo Day é indicado para turmas grandes?',
        answer:
          'Sim. A organização da logística e do cronograma é pensada justamente para acomodar turmas grandes de forma eficiente.',
      },
    ],
    galleryAlts: [
      'Photo Day exclusivo de formatura em São Paulo - Pixi Formaturas',
      'Sessão de fotos em múltiplos cenários - Photo Day - Pixi Formaturas',
      'Ensaio em estúdio durante Photo Day - Pixi Formaturas',
      'Fotos de turma ao ar livre durante Photo Day - Pixi Formaturas',
    ],
    galleryImages: ESTUDIO_IMAGES.slice(0, 4),
  },

  'pre-eventos': {
    slug: 'pre-eventos',
    name: 'Pré-Eventos Memoráveis',
    h1: 'Pré-Eventos Memoráveis de Formatura em São Paulo',
    intro: [
      'Os pré-eventos de formatura, como chá de turma e encontros da comissão, são momentos especiais que antecedem a colação de grau e merecem ser registrados com carinho.',
      'A Pixi Formaturas realiza cobertura fotográfica de pré-eventos de formatura em São Paulo, capturando a contagem regressiva e os preparativos que fazem parte da história da turma.',
    ],
    body: [
      'A jornada da formatura não começa apenas no dia da cerimônia — ela é construída ao longo de meses de planejamento, encontros e celebrações da comissão e da turma. Esses momentos também merecem registro fotográfico.',
      'O chá de turma, por exemplo, é um evento tradicional que reúne formandos e familiares para celebrar a proximidade da formatura, geralmente com decoração temática e atividades especiais. A Pixi Formaturas cobre esses eventos com o mesmo cuidado e qualidade da cerimônia oficial.',
      'Também realizamos cobertura de reuniões marcantes da comissão de formatura, ações beneficentes organizadas pela turma, sorteios, rifas e outras atividades que fazem parte do processo de arrecadação e organização da formatura.',
      'Esses registros são valiosos não apenas como lembrança, mas também como material para vídeos comemorativos, retrospectivas exibidas no baile de formatura e publicações nas redes sociais da turma ao longo do processo.',
      'Nossa equipe se adapta ao formato e à duração de cada pré-evento, oferecendo pacotes específicos que podem ser combinados com a cobertura principal da formatura ou contratados separadamente.',
      'Se a sua turma quer documentar toda a jornada até a formatura, não apenas o dia final, a Pixi Formaturas está pronta para acompanhar os pré-eventos memoráveis em São Paulo.',
    ],
    included: [
      'Cobertura fotográfica de chá de turma e eventos preparatórios',
      'Registro de reuniões e ações da comissão de formatura',
      'Fotos para uso em retrospectivas e vídeos comemorativos',
      'Pacotes flexíveis, combináveis com a cobertura principal',
      'Fotógrafo especializado em eventos escolares',
      'Galeria digital com entrega rápida das fotos',
    ],
    steps: [
      {
        title: 'Identificação dos pré-eventos',
        text: 'Mapeamos com a comissão quais momentos merecem cobertura.',
      },
      {
        title: 'Planejamento da cobertura',
        text: 'Definimos datas, horários e estilo de registro para cada evento.',
      },
      {
        title: 'Cobertura dos eventos',
        text: 'Nossa equipe registra cada pré-evento com qualidade profissional.',
      },
      {
        title: 'Entrega das fotos',
        text: 'Galeria digital entregue rapidamente para uso da comissão.',
      },
    ],
    faqs: [
      {
        question: 'O que é considerado um pré-evento de formatura?',
        answer:
          'São eventos que antecedem a cerimônia oficial, como chá de turma, reuniões marcantes da comissão, ações beneficentes e celebrações preparatórias.',
      },
      {
        question: 'É possível contratar apenas a cobertura de pré-eventos?',
        answer:
          'Sim. A cobertura de pré-eventos pode ser contratada separadamente ou combinada com o pacote principal da formatura.',
      },
      {
        question: 'As fotos dos pré-eventos podem ser usadas em vídeos de retrospectiva?',
        answer:
          'Sim. São um ótimo material para retrospectivas exibidas no baile de formatura e publicações ao longo do processo.',
      },
      {
        question: 'O chá de turma é um evento comum em formaturas escolares?',
        answer:
          'Sim. É uma tradição em muitas escolas e universidades de São Paulo, geralmente realizado meses antes da cerimônia oficial.',
      },
    ],
    galleryAlts: [
      'Chá de turma de formatura em São Paulo - Pixi Formaturas',
      'Reunião da comissão de formatura - Pixi Formaturas',
      'Evento preparatório de formatura - Pixi Formaturas',
      'Pré-evento memorável de formatura escolar - Pixi Formaturas',
    ],
    galleryImages: HOME_HERO_IMAGES.slice(0, 4),
  },

  'album-digital': {
    slug: 'album-digital',
    name: 'Álbum Digital de Formatura',
    h1: 'Álbum Digital de Formatura em São Paulo',
    intro: [
      'O álbum digital de formatura é a forma mais prática e rápida de receber e compartilhar todas as fotos da turma, em alta resolução e organizadas por evento.',
      'A Pixi Formaturas entrega álbuns digitais de formatura com galeria online de alta resolução, link de download e reconhecimento facial para toda a turma em São Paulo.',
      'O álbum digital faz parte do orçamento personalizado de cobertura e não é contratado separadamente.',
    ],
    body: [
      'Depois de um dia inteiro de celebração, a turma quer rever as fotos com tranquilidade. A agilidade na organização e disponibilização das fotos é parte importante do serviço, e a organização da entrega é um dos pilares do trabalho da Pixi Formaturas.',
      'Nosso álbum digital é uma galeria online organizada por evento — fotos de turma, ensaio externo, colação de grau, baile de gala — facilitando a navegação e a busca pelas imagens de cada momento.',
      'Um dos recursos mais valorizados pelos nossos clientes é o reconhecimento facial: a tecnologia identifica automaticamente cada aluno nas fotos, permitindo que cada formando acesse rapidamente todas as imagens em que aparece, sem precisar navegar foto por foto em uma galeria com centenas de imagens.',
      'Todas as fotos são entregues em alta resolução, prontas para impressão, com link de download individual e compartilhamento facilitado entre os alunos, familiares e amigos.',
      'A galeria fica disponível por um período prolongado após a entrega, garantindo tempo suficiente para que toda a turma baixe as fotos com tranquilidade.',
      'Se a sua turma quer agilidade, organização e praticidade na entrega das fotos de formatura, o álbum digital da Pixi Formaturas é a solução ideal para São Paulo e Grande SP.',
    ],
    included: [
      'Galeria online organizada por evento da formatura',
      'Fotos em alta resolução, prontas para impressão',
      'Reconhecimento facial automático por aluno',
      'Link de download individual e compartilhamento facilitado',
      'Entrega em até 30 dias corridos após o evento',
      'Disponibilidade prolongada da galeria online',
    ],
    steps: [
      {
        title: 'Cobertura dos eventos',
        text: 'Realizamos a cobertura fotográfica de todos os eventos contratados.',
      },
      {
        title: 'Seleção e tratamento',
        text: 'As melhores fotos são selecionadas e tratadas profissionalmente.',
      },
      {
        title: 'Organização e reconhecimento facial',
        text: 'A galeria é organizada por evento e processada com reconhecimento facial.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'A turma recebe o link de acesso e download.',
      },
    ],
    ctaMessage: 'Olá! Gostaria de um orçamento de cobertura de formatura para a turma.',
    faqs: [
      {
        question: 'Posso contratar só o álbum digital?',
        answer:
          'Não. O álbum digital faz parte do orçamento personalizado de cobertura e não é contratado separadamente.',
      },
      {
        question: 'Como funciona o álbum digital de formatura?',
        answer:
          'É uma galeria online em alta resolução, organizada por evento, com link de download individual e reconhecimento facial para facilitar a busca por fotos de cada aluno.',
      },
      {
        question: 'Quanto tempo leva para receber o álbum digital?',
        answer:
          'As fotos tratadas são entregues em galeria online em até 30 dias corridos após o evento.',
      },
      {
        question: 'O reconhecimento facial funciona para todos os alunos da turma?',
        answer:
          'Sim. A tecnologia identifica automaticamente cada aluno presente nas fotos, facilitando a busca individual na galeria.',
      },
      {
        question: 'As fotos podem ser baixadas em alta resolução?',
        answer:
          'Sim. Todas as fotos da galeria digital são disponibilizadas em alta resolução, prontas para impressão.',
      },
      {
        question: 'Por quanto tempo a galeria fica disponível?',
        answer:
          'A galeria permanece disponível por um período prolongado após a entrega, garantindo tempo para toda a turma acessar e baixar as fotos.',
      },
    ],
    galleryAlts: [
      'Galeria digital de fotos de formatura - Pixi Formaturas',
      'Álbum digital de formatura em alta resolução - Pixi Formaturas',
      'Reconhecimento facial em fotos de formatura - Pixi Formaturas',
      'Entrega de fotos de formatura online - Pixi Formaturas',
    ],
    galleryImages: HOME_HERO_IMAGES.slice(4, 8),
  },

  'album-impresso': {
    slug: 'album-impresso',
    name: 'Álbum Impresso Personalizado',
    h1: 'Álbum Impresso Personalizado de Formatura',
    intro: [
      'O álbum impresso personalizado é o registro físico definitivo da formatura, com design exclusivo, papel fotográfico de alta qualidade e acabamento premium.',
      'A Pixi Formaturas produz álbuns impressos personalizados por turma, transformando as melhores fotos da formatura em um objeto de memória que pode ser folheado por gerações em São Paulo.',
    ],
    body: [
      'Apesar da praticidade do álbum digital, muitas turmas e famílias ainda valorizam o álbum impresso como item de memória física — algo que pode ser exibido em casa, folheado com a família e guardado por décadas.',
      'O álbum impresso personalizado da Pixi Formaturas é desenvolvido com um design exclusivo para cada turma, organizando as fotos por momentos da formatura: fotos de turma, ensaio externo, colação de grau e festa.',
      'Utilizamos papel fotográfico de alta qualidade e acabamento premium, com opções de capa personalizada que podem incluir o nome da turma, da escola e o ano de formatura.',
      'O processo de criação do álbum começa com a curadoria das melhores fotos de cada evento, seguida pela diagramação profissional, que organiza as imagens de forma harmônica e conta visualmente a história da formatura.',
      'O álbum impresso pode ser produzido em diferentes tamanhos e formatos, e também é possível criar versões individuais ou exemplares para a comissão de formatura, professores homenageados e patronos.',
      'Se a sua turma quer um registro físico de alta qualidade da formatura, além da galeria digital, a Pixi Formaturas oferece a opção de álbum impresso personalizado em São Paulo.',
    ],
    included: [
      'Curadoria das melhores fotos de cada evento da formatura',
      'Diagramação profissional e design exclusivo por turma',
      'Papel fotográfico de alta qualidade e acabamento premium',
      'Capa personalizada com nome da turma, escola e ano',
      'Opções de tamanho e formato de álbum',
      'Possibilidade de exemplares individuais ou para homenageados',
    ],
    steps: [
      {
        title: 'Curadoria das fotos',
        text: 'Selecionamos as melhores imagens de cada evento da formatura.',
      },
      {
        title: 'Diagramação e design',
        text: 'Criamos um layout exclusivo que conta a história da turma.',
      },
      {
        title: 'Aprovação do layout',
        text: 'A comissão revisa e aprova o design antes da impressão.',
      },
      {
        title: 'Produção e entrega',
        text: 'O álbum é impresso com acabamento premium e entregue à turma.',
      },
    ],
    faqs: [
      {
        question: 'O álbum impresso substitui o álbum digital?',
        answer:
          'Não. O álbum impresso é um complemento ao álbum digital, oferecendo um registro físico de alta qualidade da formatura.',
      },
      {
        question: 'É possível personalizar a capa do álbum?',
        answer:
          'Sim. A capa pode ser personalizada com o nome da turma, da escola e o ano de formatura.',
      },
      {
        question: 'Quem participa da escolha das fotos do álbum impresso?',
        answer:
          'A curadoria inicial é feita pela nossa equipe, mas a comissão de formatura participa da aprovação do layout final.',
      },
      {
        question: 'É possível fazer álbuns individuais para os formandos?',
        answer:
          'Sim. Além do álbum principal da turma, é possível produzir exemplares individuais ou para homenageados, conforme a demanda.',
      },
    ],
    galleryAlts: [
      'Álbum impresso personalizado de formatura - Pixi Formaturas',
      'Capa personalizada de álbum de turma - Pixi Formaturas',
      'Páginas de álbum de formatura com fotos - Pixi Formaturas',
      'Álbum de formatura com acabamento premium - Pixi Formaturas',
    ],
    galleryImages: HOME_HERO_IMAGES.slice(8, 12),
  },

  'identificacao-personalizada': {
    slug: 'identificacao-personalizada',
    name: 'Identificação Personalizada',
    h1: 'Identificação Personalizada em Fotografia de Formatura',
    intro: [
      'A identificação personalizada por reconhecimento facial é uma tecnologia que facilita a vida de cada formando na hora de encontrar suas fotos na galeria digital.',
      'A Pixi Formaturas utiliza tecnologia de reconhecimento facial para identificar automaticamente cada aluno nas fotos de formatura, organizando a galeria digital de forma individualizada em São Paulo.',
    ],
    body: [
      'Imagine uma galeria digital com milhares de fotos de todos os eventos da formatura — fotos de turma, ensaio externo, colação de grau e baile. Encontrar todas as fotos em que você aparece, manualmente, levaria horas.',
      'É justamente esse problema que a identificação personalizada por reconhecimento facial resolve. A tecnologia analisa as fotos da galeria e identifica automaticamente o rosto de cada aluno, criando uma seleção individualizada.',
      'Cada formando recebe acesso a uma galeria personalizada, com todas as fotos em que aparece, de todos os eventos cobertos — sem precisar navegar por centenas ou milhares de imagens.',
      'Esse recurso é especialmente valioso para turmas grandes, com múltiplos eventos cobertos ao longo do processo de formatura, onde a quantidade total de fotos pode ser muito grande.',
      'Além da praticidade, a identificação personalizada também torna o compartilhamento mais eficiente: cada aluno pode baixar diretamente sua seleção individual, sem depender de terceiros para filtrar as fotos.',
      'A tecnologia de reconhecimento facial está integrada à entrega do álbum digital da Pixi Formaturas, fazendo parte da experiência padrão oferecida às turmas em São Paulo e Grande SP.',
    ],
    included: [
      'Tecnologia de reconhecimento facial integrada à galeria digital',
      'Identificação automática de cada aluno nas fotos',
      'Galeria individualizada por formando',
      'Compatível com fotos de todos os eventos cobertos',
      'Facilita o compartilhamento individual das fotos',
      'Disponível como parte do álbum digital de formatura',
    ],
    steps: [
      {
        title: 'Cobertura fotográfica dos eventos',
        text: 'Realizamos a cobertura de todos os eventos da formatura.',
      },
      {
        title: 'Processamento das imagens',
        text: 'As fotos são organizadas e processadas com reconhecimento facial.',
      },
      {
        title: 'Geração das galerias individuais',
        text: 'Cada aluno recebe uma seleção personalizada de suas fotos.',
      },
      {
        title: 'Acesso à galeria',
        text: 'Os formandos acessam e baixam suas fotos individualmente.',
      },
    ],
    faqs: [
      {
        question: 'O que é o reconhecimento facial nas fotos de formatura?',
        answer:
          'É uma tecnologia que identifica automaticamente o rosto de cada aluno nas fotos, criando uma galeria individualizada para cada formando.',
      },
      {
        question: 'Preciso pagar à parte pelo reconhecimento facial?',
        answer:
          'O reconhecimento facial está integrado à entrega do álbum digital, fazendo parte da experiência padrão oferecida pela Pixi Formaturas.',
      },
      {
        question: 'O reconhecimento facial funciona em fotos de grupo?',
        answer:
          'Sim. A tecnologia identifica todos os alunos presentes em fotos de grupo, incluindo cada um deles na respectiva galeria individual.',
      },
      {
        question: 'É necessário cadastrar uma foto de referência de cada aluno?',
        answer:
          'O processo de identificação é otimizado para funcionar a partir das próprias fotos do evento, sem necessidade de cadastros complexos prévios.',
      },
    ],
    galleryAlts: [
      'Reconhecimento facial em galeria de fotos de formatura - Pixi Formaturas',
      'Identificação personalizada de alunos em fotos - Pixi Formaturas',
      'Galeria individualizada de formatura - Pixi Formaturas',
      'Tecnologia de identificação em fotos de turma - Pixi Formaturas',
    ],
    galleryImages: HOME_HERO_IMAGES.slice(12, 16),
  },

  'solucoes-digitais': {
    slug: 'solucoes-digitais',
    name: 'Soluções Digitais para Fotografia de Formatura',
    h1: 'Soluções Digitais para Fotografia de Formatura',
    intro: [
      'As soluções digitais da Pixi Formaturas reúnem plataformas completas para entrega, organização e compartilhamento das fotos de formatura, integradas com reconhecimento facial.',
      'Oferecemos soluções digitais para fotografia de formatura em São Paulo, conectando galeria online, download em alta resolução e identificação por reconhecimento facial em uma experiência única para a turma.',
    ],
    body: [
      'A tecnologia mudou a forma como as fotos de formatura são entregues e consumidas. Hoje, mais do que receber um CD ou pen drive, as turmas esperam uma experiência digital completa, prática e acessível de qualquer dispositivo.',
      'As soluções digitais da Pixi Formaturas foram desenvolvidas pensando exatamente nisso: uma plataforma online que reúne todas as fotos da formatura, organizadas por evento, com navegação simples e acesso de qualquer lugar.',
      'Além da galeria organizada, a plataforma conta com reconhecimento facial integrado, permitindo que cada formando encontre rapidamente suas próprias fotos entre centenas ou milhares de imagens.',
      'O download das fotos é feito em alta resolução, prontas para impressão, e o compartilhamento pode ser feito diretamente pelos formandos, sem necessidade de intermediários.',
      'Essas soluções digitais também facilitam a vida da comissão de formatura, que pode acompanhar a entrega de forma centralizada e garantir que todos os alunos tenham acesso facilitado às suas fotos.',
      'Se a sua turma busca uma forma moderna, prática e organizada de receber as fotos da formatura, as soluções digitais da Pixi Formaturas são a resposta certa em São Paulo e Grande SP.',
    ],
    included: [
      'Plataforma online integrada para entrega das fotos',
      'Galeria organizada por evento da formatura',
      'Reconhecimento facial integrado à plataforma',
      'Download em alta resolução, pronto para impressão',
      'Compartilhamento facilitado para os formandos',
      'Acesso centralizado para a comissão de formatura',
    ],
    steps: [
      {
        title: 'Cobertura dos eventos',
        text: 'Realizamos a cobertura fotográfica completa da formatura.',
      },
      {
        title: 'Upload e organização',
        text: 'As fotos são organizadas na plataforma digital por evento.',
      },
      {
        title: 'Processamento com reconhecimento facial',
        text: 'A plataforma identifica automaticamente cada aluno nas fotos.',
      },
      {
        title: 'Acesso da turma',
        text: 'Os formandos acessam, visualizam e baixam suas fotos online.',
      },
    ],
    faqs: [
      {
        question: 'O que são as soluções digitais da Pixi Formaturas?',
        answer:
          'São plataformas online que integram galeria de fotos, reconhecimento facial e download em alta resolução, facilitando a entrega e o acesso às fotos de formatura.',
      },
      {
        question: 'A plataforma funciona em celular e computador?',
        answer:
          'Sim. A plataforma é acessível de qualquer dispositivo com acesso à internet, seja computador, tablet ou celular.',
      },
      {
        question: 'A comissão de formatura tem acesso facilitado à plataforma?',
        answer:
          'Sim. A comissão pode acompanhar a entrega de forma centralizada, garantindo que toda a turma tenha acesso às fotos.',
      },
      {
        question: 'As soluções digitais substituem a entrega de mídia física?',
        answer:
          'Para a maioria das turmas, sim. Mas é possível combinar a entrega digital com o álbum impresso personalizado, conforme a necessidade.',
      },
    ],
    galleryAlts: [
      'Plataforma digital de fotos de formatura - Pixi Formaturas',
      'Galeria online integrada de formatura - Pixi Formaturas',
      'Soluções digitais para entrega de fotos - Pixi Formaturas',
      'Acesso digital às fotos de formatura - Pixi Formaturas',
    ],
    galleryImages: BAILE_DE_GALA_IMAGES.slice(4, 8),
  },

  'ensaio-meio-medico': {
    slug: 'ensaio-meio-medico',
    name: 'Ensaio de Meio de Curso e Meio Médico',
    h1: 'Ensaio de Meio de Curso e Meio Médico em SP',
    serviceType: 'Fotografia de Formatura Universitária',
    lastModified: '2026-11-24',
    intro: [
      'O ensaio de meio de curso é o registro fotográfico de um marco que muitas turmas de Medicina e de outros cursos da área da saúde fazem questão de celebrar antes da formatura: a passagem pela metade da graduação e a chegada às etapas mais práticas, como o ciclo clínico e o internato.',
      'A Pixi Formaturas realiza ensaios de meio de curso para turmas universitárias em São Paulo. A equipe vai até a faculdade ou até a locação escolhida pela turma e planeja a sessão em conjunto com a comissão, do roteiro ao figurino.',
    ],
    body: [
      'O ensaio de meio de curso não é a formatura. A formatura, com colação de grau, jaleco e beca, encerra a graduação e tem o seu próprio conjunto de serviços para turmas de Medicina, apresentado na página de [empresas de formatura para Medicina](/empresas-de-formatura-medicina/). O meio de curso, por sua vez, é uma pausa no meio do caminho: a turma se reúne, registra a história construída até ali e olha para as etapas que ainda virão.',
      'Por ser um momento menos protocolar do que a colação de grau, o ensaio de meio de curso pode ter um clima descontraído. A turma participa da escolha do estilo das fotos, e a equipe conduz a sessão com direção de poses para que todos fiquem à vontade, tanto nas fotos de grupo quanto nos retratos individuais.',
      'A locação é definida junto com a turma. O ensaio pode acontecer na própria faculdade, aproveitando fachadas, pátios, corredores e outros espaços que a instituição autorize, em uma locação externa escolhida pela turma ou em estúdio, com fundo neutro e iluminação controlada. Nossa estrutura móvel permite levar equipamento de fotografia e iluminação até o local combinado.',
      'Quando a turma deseja registrar o ambiente de estágio, o ensaio também pode ser planejado em clínicas, hospitais ou outros espaços de prática, sempre conforme a autorização da instituição responsável. Nesses ambientes, o planejamento prioriza a privacidade: o roteiro é definido com a instituição para não expor pacientes, prontuários ou áreas restritas, e o que pode ou não ser fotografado é combinado antes do dia da sessão.',
      'O figurino é decisão da turma. Algumas turmas preferem roupas casuais, outras escolhem o jaleco e acessórios do curso, e há quem combine estilos diferentes para as fotos em grupo e para os retratos individuais. Orientamos a comissão sobre cores, horário e luz para que o resultado combine com o local escolhido.',
      'Além das fotos de turma e dos retratos individuais, é possível fotografar grupos menores, como amigos próximos e grupos de estudo, imagens perfeitas para compartilhar nas redes sociais e guardar como lembrança. Todas as fotos passam por seleção e tratamento profissional antes de entrar na galeria digital da turma.',
      'O ensaio de meio de curso também pode ser combinado com a cobertura da formatura, para manter uma identidade visual coerente entre as duas etapas do curso. Para conhecer referências de ensaios universitários e da área da saúde, veja os artigos [Ensaio de Formatura de Medicina em SP](/blog/ensaio-formatura-medicina-sp/), [Ensaios Médicos de Formatura](/blog/ensaios-medicos-formatura/), [Fotos de Formatura de Medicina](/blog/fotos-formatura-medicina/) e [Ensaio de Formatura de Enfermagem](/blog/ensaio-formatura-enfermagem/).',
      'No dia do ensaio, a equipe organiza a sessão para que ninguém espere sem necessidade. Como a agenda da turma pode ser apertada, o planejamento procura concentrar a sessão em horários combinados com antecedência, definir a ordem dos grupos e prever pausas para troca de roupa e descanso, de modo que o ensaio seja tranquilo e produtivo para todos os formandos.',
      'Em locações externas, a luz natural muda ao longo do dia, e a escolha do horário faz diferença no resultado. A equipe orienta a comissão sobre os melhores horários para o local escolhido e sobre alternativas em caso de mau tempo. Em ambientes internos ou em estúdio, levamos iluminação própria para manter a qualidade das fotos independentemente das condições do local.',
      'O ensaio de meio de curso também pode ser adaptado a outros cursos da área da saúde. O conceito, o figurino e os ambientes mudam de acordo com a turma, e a equipe ajuda a comissão a definir uma proposta que represente a identidade do curso, sem depender de modelos prontos e sem exigir que a turma siga um padrão único.',
      'Se a sua turma quer registrar o meio do curso, a Pixi Formaturas ajuda a definir locação, figurino e roteiro, e também a decidir se o ensaio faz mais sentido na faculdade, ao ar livre ou em estúdio. Para turmas que já estão no internato, veja também a página de [fotografia de internato e clínica](/servicos/internato-clinica/).',
    ],
    extraSection: {
      title: 'Meio de curso ou formatura: qual é a diferença?',
      text: 'A formatura marca o encerramento da graduação e normalmente envolve colação de grau, cerimônias e festa, com cobertura fotográfica organizada em torno desses eventos. O ensaio de meio de curso acontece antes disso, no meio do percurso, e tem outro objetivo: registrar a turma em um momento de transição, sem o formato de cerimônia. Por isso, o roteiro é mais livre e a locação é mais flexível. As duas opções se complementam, e a turma pode conversar com a equipe da Pixi sobre combinar as duas etapas, mantendo o mesmo estilo de fotografia ao longo do curso.',
    },
    included: [
      'Reunião de planejamento com a comissão para definir locação, figurino e roteiro',
      'Ensaio na faculdade, em locação externa escolhida pela turma ou em estúdio',
      'Fotos de turma, retratos individuais e de grupos menores',
      'Direção de poses e orientação sobre figurino, horário e luz',
      'Ensaio em ambientes de estágio apenas quando a instituição autoriza',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Alinhamento com a comissão',
        text: 'Definimos a data, a locação e o estilo do ensaio junto com a turma.',
      },
      {
        title: 'Planejamento do roteiro',
        text: 'Organizamos os pontos de fotografia, o horário de luz e os grupos que serão fotografados.',
      },
      {
        title: 'Realização do ensaio',
        text: 'A equipe leva a estrutura até o local e conduz a sessão com direção de poses.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'As fotos tratadas são disponibilizadas em galeria online, com reconhecimento facial por aluno.',
      },
    ],
    faqs: [
      {
        question: 'O que é o ensaio de meio de curso?',
        answer:
          'É o registro fotográfico de um marco no meio da graduação, como a chegada ao ciclo clínico ou ao internato. Pode ser feito por turmas de Medicina e de outros cursos da área da saúde que querem celebrar essa etapa antes da formatura.',
      },
      {
        question: 'Qual a diferença entre o ensaio de meio de curso e a formatura?',
        answer:
          'A formatura encerra a graduação, com colação de grau e outros eventos. O ensaio de meio de curso acontece no meio do percurso, sem o formato de cerimônia, e tem roteiro e locação mais flexíveis.',
      },
      {
        question: 'Onde o ensaio pode ser realizado?',
        answer:
          'Na própria faculdade, em locações externas escolhidas pela turma ou em estúdio. A equipe leva a estrutura de fotografia e iluminação até o local combinado.',
      },
      {
        question: 'É possível fotografar em clínicas e hospitais de estágio?',
        answer:
          'Somente quando a instituição responsável autoriza. Nesse caso, o roteiro é combinado com antecedência para preservar a privacidade de pacientes, prontuários e áreas restritas.',
      },
      {
        question: 'A turma pode usar jaleco no ensaio?',
        answer:
          'Sim, o figurino é escolha da turma. Algumas preferem jaleco e acessórios do curso, outras roupas casuais, e é possível combinar estilos diferentes nas fotos em grupo e nos retratos individuais.',
      },
      {
        question: 'Como solicitar um orçamento?',
        answer:
          'O orçamento é personalizado, de acordo com o tamanho da turma, a locação e o que será fotografado. Basta entrar em contato pelo WhatsApp e informar o curso, a faculdade e o número aproximado de formandos.',
      },
    ],
    galleryAlts: [],
  },

  'culto-missa-formatura': {
    slug: 'culto-missa-formatura',
    name: 'Culto e Missa de Formatura',
    h1: 'Fotografia de Culto e Missa de Formatura',
    serviceType: 'Fotografia de Formatura',
    lastModified: '2026-11-24',
    intro: [
      'A missa e o culto de formatura são celebrações religiosas que muitas turmas incluem na programação para agradecer pela conclusão de uma etapa. É um momento de emoção, de presença das famílias e de silêncio, que pede da fotografia discrição e respeito ao rito.',
      'A Pixi Formaturas realiza a cobertura fotográfica de missas e cultos de formatura em São Paulo, com equipe preparada para ambientes de pouca luz e para as regras de cada celebração. Quando a turma deseja, a cobertura pode ser complementada com filmagem.',
    ],
    body: [
      'Cada celebração tem as suas próprias regras sobre onde o fotógrafo pode ficar, quando pode fotografar e o que deve ser evitado, e essas regras variam de comunidade para comunidade. Por isso, o primeiro passo do nosso trabalho é combinar o roteiro com a comissão e com o responsável pela celebração, para que a equipe saiba exatamente como atuar.',
      'Durante a celebração, a equipe trabalha de forma discreta: posicionamento combinado previamente, deslocamento mínimo e sem interferir na liturgia. Para ambientes com pouca luz e restrição de flash, usamos equipamento profissional adequado, que permite fotografar sem iluminação artificial.',
      'Os momentos registrados dependem da programação da celebração e do que for combinado com a comissão. Podem incluir a entrada da turma, os momentos de oração e de homenagem, a participação das famílias e a saída dos formandos. Também podem ser feitas fotos de grupo antes ou depois da celebração, quando o local e a comunidade permitem.',
      'A missa ou o culto pode ser uma das etapas de um conjunto de eventos da formatura. Para a cerimônia oficial da instituição, veja a página de [fotografia de colação de grau](/servicos/colacao-de-grau/), e para a celebração e a festa da turma, a página de [colação festiva](/servicos/colacao-festiva/). A cobertura da celebração religiosa pode ser combinada com qualquer uma delas.',
      'A fotografia é o foco da cobertura. Se a turma quiser, a equipe de audiovisual pode acompanhar o mesmo roteiro e registrar a celebração em vídeo, como complemento às fotos. Para saber mais, veja a página de [filmagem de formatura](/servicos/filmagem-formatura/).',
      'Toda a cobertura é planejada com antecedência junto à comissão: horário, local, regras da comunidade, pessoas que devem ser fotografadas e quem será o contato da equipe no dia. Quanto mais cedo esses detalhes são definidos, mais tranquila fica a atuação da equipe durante a celebração.',
      'A turma também pode se preparar para a celebração. Conversamos com a comissão sobre o figurino mais adequado ao ambiente, o horário de chegada dos formandos e os grupos que devem ser fotografados, para que a organização do dia seja simples e a equipe possa concentrar a atenção nos momentos que importam.',
      'As famílias e os convidados fazem parte da celebração, e a cobertura pode incluir o registro dos formandos com seus familiares, sempre respeitando o ambiente e as regras da comunidade. Quando a comunidade permite, fotos de grupo com as famílias antes ou depois da celebração podem render imagens de grande valor afetivo.',
      'A equipe também cuida da própria postura durante a celebração: traje discreto, silêncio nos deslocamentos e atenção aos momentos de oração e de homenagem. A ideia é que a presença da fotografia seja percebida o mínimo possível, e que a celebração aconteça com a tranquilidade que o momento merece.',
      'Cada celebração é única, e o roteiro de fotografia se adapta a ela. Em algumas, a turma entra em cortejo; em outras, já está acomodada quando a celebração começa. Em algumas, há momentos de bênção ou de entrega de lembranças; em outras, o foco é a leitura e a oração. Por isso, conversamos antes com a comissão para entender como será a programação e definir quais momentos são prioritários para a turma.',
      'Depois da celebração, as fotos passam por seleção e tratamento profissional e são entregues em galeria digital com reconhecimento facial, para que cada formando e cada família encontrem rapidamente as imagens em que aparecem. Se a sua turma está organizando uma missa ou um culto de formatura, a Pixi Formaturas ajuda a planejar a cobertura de acordo com a celebração.',
    ],
    extraSection: {
      title: 'Missa ou culto, colação oficial e festa: como se complementam?',
      text: 'A celebração religiosa, a colação de grau e a festa são momentos diferentes da formatura, e cada um pede um olhar fotográfico diferente. Na celebração religiosa, o foco é a discrição e a emoção contida. Na colação oficial, o foco é o protocolo da instituição, com entrada da turma, discursos e entrega simbólica dos diplomas. Na festa, o foco é a espontaneidade, com jantar, brindes e pista de dança. Quando a mesma equipe acompanha mais de um desses momentos, o álbum final tem um padrão visual mais coerente, e a turma pode conversar com a Pixi sobre quais deles quer incluir na cobertura.',
    },
    included: [
      'Reunião de alinhamento com a comissão e com o responsável pela celebração',
      'Cobertura fotográfica discreta, sem interferir na celebração',
      'Equipamento adequado para ambientes com pouca luz e restrição de flash',
      'Fotos de grupo antes ou depois da celebração, quando o local permite',
      'Possibilidade de filmagem como complemento à fotografia',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Alinhamento do roteiro',
        text: 'Combinamos com a comissão e com o responsável pela celebração as regras e os momentos a registrar.',
      },
      {
        title: 'Planejamento do posicionamento',
        text: 'Definimos onde a equipe ficará para fotografar sem interferir na celebração.',
      },
      {
        title: 'Cobertura da celebração',
        text: 'A equipe registra, com discrição, os momentos combinados.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'As fotos tratadas são disponibilizadas em galeria online, com reconhecimento facial por aluno.',
      },
    ],
    faqs: [
      {
        question: 'A cobertura de missa e culto de formatura interfere na celebração?',
        answer:
          'Não deve. A equipe trabalha de forma discreta, com posicionamento combinado antes e equipamento adequado para pouca luz, sem uso de flash quando a comunidade assim solicita.',
      },
      {
        question: 'Como é combinada a cobertura com a comunidade responsável pela celebração?',
        answer:
          'A cobertura é planejada de acordo com a celebração e com as regras da comunidade. Conte para a equipe como será a cerimônia da sua turma, para que o roteiro seja combinado com respeito às suas características.',
      },
      {
        question: 'É permitido usar flash durante a celebração?',
        answer:
          'Depende das regras de cada comunidade. Por isso, trabalhamos com equipamento preparado para ambientes com pouca luz e restrição de flash, e combinamos o que é permitido antes do evento.',
      },
      {
        question: 'Dá para incluir filmagem da celebração?',
        answer:
          'Sim. A filmagem pode ser incluída como complemento da cobertura fotográfica, conforme combinado com a comissão e com a comunidade responsável pela celebração.',
      },
      {
        question: 'A missa ou o culto pode ser combinado com outros eventos da formatura?',
        answer:
          'Sim. A cobertura pode ser combinada com a colação de grau, a colação festiva, o jantar e o baile, conforme o pacote escolhido pela turma.',
      },
      {
        question: 'Como solicitar um orçamento?',
        answer:
          'O orçamento é personalizado, de acordo com o tamanho da turma, a programação e os serviços escolhidos. Basta entrar em contato pelo WhatsApp e contar como será a celebração da sua turma.',
      },
    ],
    galleryAlts: [],
  },

  'internato-clinica': {
    slug: 'internato-clinica',
    name: 'Fotografia de Internato e Clínica',
    h1: 'Fotografia de Internato e Clínica para Formandos de Medicina',
    serviceType: 'Fotografia de Formatura Universitária',
    lastModified: '2026-11-24',
    intro: [
      'O ciclo clínico e o internato estão entre as fases mais marcantes da graduação em Medicina: é quando a rotina de estudo se aproxima da prática, e a turma passa a viver o curso em ambientes muito diferentes da sala de aula. Registrar essa fase é uma forma de guardar a memória desse período.',
      'A Pixi Formaturas realiza o registro fotográfico de etapas importantes da graduação em Medicina, com ensaios temáticos planejados junto à turma e conforme a autorização das instituições envolvidas. A equipe leva a estrutura até o local combinado.',
    ],
    body: [
      'O registro de internato e clínica é diferente de uma formatura. Aqui, o objetivo é retratar o formando em seu percurso: o jaleco, os instrumentos do curso, os ambientes de estudo e de prática e o companheirismo com os colegas. A formatura de Medicina, com colação de grau e beca branca, tem os seus próprios serviços, descritos na página de [empresas de formatura para Medicina](/empresas-de-formatura-medicina/).',
      'Os ensaios temáticos são planejados junto à turma. A comissão e a equipe definem o conceito, os ambientes e o figurino, que podem incluir jaleco, acessórios do curso e roupas casuais. Também é possível fotografar grupos menores, como amigos próximos e grupos de rodízio ou de estágio, além dos retratos individuais.',
      'Quando a turma deseja fotografar em ambientes de prática clínica, como hospitais, clínicas e unidades de saúde, o ensaio depende sempre da autorização da instituição responsável. A equipe combina com antecedência o dia, o horário e as áreas liberadas, e o planejamento prioriza a privacidade: o roteiro é definido para não expor pacientes, prontuários ou áreas restritas.',
      'Nem sempre a fotografia em ambiente clínico é possível, e isso não impede o ensaio. A faculdade, com seus laboratórios, salas e espaços de convivência, quando autorizados, e as locações externas escolhidas pela turma também permitem registrar essa fase com identidade visual própria. A equipe ajuda a turma a escolher a opção mais adequada ao que a instituição autoriza.',
      'A estrutura da Pixi é móvel: levamos equipamento de fotografia e iluminação até o local combinado, e a equipe se adapta ao espaço disponível, inclusive em ambientes internos com pouca luz. O trabalho é planejado para não atrapalhar a rotina da instituição.',
      'O ensaio de internato e clínica pode ser combinado com o [ensaio de meio de curso e meio médico](/servicos/ensaio-meio-medico/), que registra a turma na metade da graduação, e com a cobertura da formatura. Assim, a turma mantém um padrão visual coerente ao longo do curso, da metade até a colação de grau.',
      'Os conceitos do ensaio variam de turma para turma. Algumas preferem uma proposta mais clássica, com jaleco e acessórios do curso em ambientes da faculdade; outras buscam um estilo mais descontraído, em locações externas, com roupas casuais e fotos em movimento. A equipe ajuda a turma a transformar a ideia em um roteiro de fotografia viável para o local e o horário disponíveis.',
      'A autorização para fotografar em ambientes de prática é da instituição e pode ser solicitada pela turma ou pela comissão. A equipe orienta sobre as informações que podem ser necessárias, como data, horário, número de pessoas e equipamentos, e adapta o roteiro ao que for liberado, para que o ensaio seja planejado dentro das regras do local.',
      'Os retratos individuais têm um papel especial nesse tipo de ensaio, porque registram cada formando em uma fase de transição. Eles podem ser feitos com ou sem jaleco, em ambientes diferentes, e complementam as fotos de grupo, que mostram a união da turma. Todas as imagens passam por seleção e tratamento profissional antes da entrega.',
      'O ensaio também pode servir como registro coletivo de uma etapa vivida em conjunto. Fotos em que a turma aparece reunida, em ambientes que lembram a rotina do curso, podem ter grande valor afetivo com o passar do tempo, e a equipe organiza os grupos para que todos os formandos participem, mesmo quando as agendas de estágio dificultam reunir todo mundo ao mesmo tempo.',
      'Para planejar o registro do internato da sua turma, o primeiro passo é conversar com a equipe da Pixi Formaturas sobre o conceito, as locações possíveis e o que a instituição autoriza. A partir daí, montamos o roteiro e um orçamento personalizado.',
    ],
    extraSection: {
      title: 'Ambiente clínico ou faculdade: onde fotografar?',
      text: 'Não existe uma resposta única. Ambientes de prática clínica têm valor simbólico para a turma, mas dependem de autorização, têm regras de privacidade e podem ter restrições de horário e de acesso. A faculdade e as locações externas são mais flexíveis e permitem planejar o ensaio com mais liberdade de roteiro, figurino e horário. A equipe da Pixi ajuda a turma a avaliar as opções durante a reunião de planejamento e pode combinar mais de um ambiente, conforme o que a instituição autorizar.',
    },
    included: [
      'Reunião de planejamento para definir conceito, ambientes e figurino',
      'Ensaio temático na faculdade, em locação externa ou em ambiente de prática, quando autorizado',
      'Retratos individuais, fotos de turma e de grupos menores',
      'Planejamento que preserva a privacidade de pacientes, prontuários e áreas restritas',
      'Equipamento de fotografia e iluminação levado até o local combinado',
      'Galeria digital com reconhecimento facial por aluno',
    ],
    steps: [
      {
        title: 'Alinhamento do conceito',
        text: 'Definimos junto com a turma o conceito, o figurino e os ambientes desejados para o ensaio.',
      },
      {
        title: 'Autorização e roteiro',
        text: 'Verificamos o que a instituição autoriza e organizamos o horário e as áreas liberadas.',
      },
      {
        title: 'Realização do ensaio',
        text: 'A equipe leva a estrutura até o local e conduz a sessão com direção de poses.',
      },
      {
        title: 'Entrega da galeria digital',
        text: 'As fotos tratadas são disponibilizadas em galeria online, com reconhecimento facial por aluno.',
      },
    ],
    faqs: [
      {
        question: 'O que é a fotografia de internato e clínica?',
        answer:
          'É o registro fotográfico de uma fase marcante da graduação em Medicina, com ensaios temáticos planejados junto à turma, na faculdade, em locações externas ou em ambientes de prática, quando a instituição autoriza.',
      },
      {
        question: 'É permitido fotografar em hospitais e clínicas?',
        answer:
          'Depende da autorização da instituição responsável. Quando autorizado, o roteiro é combinado com antecedência para preservar a privacidade de pacientes, prontuários e áreas restritas.',
      },
      {
        question: 'E se a instituição não autorizar a fotografia no ambiente clínico?',
        answer:
          'O ensaio continua possível na faculdade ou em locações externas escolhidas pela turma, com o mesmo cuidado de planejamento e de direção de poses.',
      },
      {
        question: 'Qual a diferença entre este ensaio, o de meio de curso e a formatura?',
        answer:
          'O ensaio de internato e clínica registra uma fase prática do curso. O de meio de curso registra a turma na metade da graduação, e a formatura encerra o curso, com colação de grau e outros eventos.',
      },
      {
        question: 'A turma pode usar jaleco e acessórios do curso?',
        answer:
          'Sim. O figurino é decisão da turma, e a equipe orienta sobre cores e luz para que o resultado combine com o ambiente escolhido.',
      },
      {
        question: 'Como solicitar um orçamento?',
        answer:
          'O orçamento é personalizado, de acordo com o tamanho da turma, os ambientes escolhidos e o que será fotografado. Basta entrar em contato pelo WhatsApp e informar o curso e o número aproximado de formandos.',
      },
    ],
    galleryAlts: [],
  },

  'filmagem-formatura': {
    slug: 'filmagem-formatura',
    name: 'Filmagem de Formatura',
    h1: 'Filmagem de Formatura em SP: Colação, Jantar e Baile',
    serviceType: 'Filmagem de Formatura',
    lastModified: '2026-11-24',
    intro: [
      'A filmagem de formatura registra em vídeo aquilo que a fotografia não consegue guardar sozinha: o som dos discursos, o movimento da pista de dança, a emoção das famílias e a energia de cada momento da cerimônia e da festa.',
      'A Pixi Formaturas atua com fotografia de formatura desde 2015 e oferece a filmagem como complemento da cobertura fotográfica. Foto e vídeo são planejados juntos, a partir do mesmo roteiro definido com a comissão, para uma cobertura integrada do evento.',
    ],
    body: [
      'A fotografia continua sendo o centro do trabalho da Pixi, e a filmagem entra como um complemento: o vídeo acrescenta movimento, som e narrativa ao registro fotográfico, sem substituí-lo. A turma pode escolher quais eventos quer acompanhar em vídeo, e a equipe monta a cobertura de acordo com o roteiro de cada um.',
      'Na colação de grau, a filmagem exige discrição e conhecimento do protocolo: posicionamento combinado antes, deslocamento mínimo e atenção aos momentos de silêncio. O vídeo pode registrar a entrada da turma, os discursos, as homenagens e a entrega simbólica dos diplomas, de acordo com o que a instituição permite. Para conhecer a cobertura fotográfica da cerimônia oficial, veja a página de [colação de grau](/servicos/colacao-de-grau/).',
      'No jantar e no baile, o vídeo captura o que melhor representa a noite: a chegada dos convidados, os brindes, os discursos de despedida, as coreografias e a pista de dança. A cobertura fotográfica dessa etapa é descrita na página de [jantar e baile de gala](/servicos/jantar-baile-de-gala/), e a celebração da turma em formato de festa, na de [colação festiva](/servicos/colacao-festiva/).',
      'Um dos produtos possíveis da filmagem é o vídeo de melhores momentos: uma edição que reúne os trechos mais marcantes do evento em uma narrativa única, com imagem e som, pensada para ser compartilhada com a turma e com as famílias. A edição é feita a partir do material captado e combinada com a comissão.',
      'Do ponto de vista técnico, filmar uma formatura exige preparo para ambientes de pouca luz, som de difícil captação e muito movimento, como auditórios, igrejas e salões de festa. A equipe trabalha com equipamento profissional e se adapta ao espaço de cada evento.',
      'Como a fotografia e a filmagem seguem o mesmo roteiro, a atuação das duas frentes é combinada com antecedência para que uma não atrapalhe a outra: posicionamento, deslocamento e momentos prioritários são alinhados entre foto e vídeo antes do evento.',
      'O roteiro de vídeo é definido junto com a comissão, evento por evento. Na colação de grau, os momentos prioritários costumam ser a entrada da turma, os discursos e a entrega dos diplomas; no jantar e no baile, a chegada, os brindes e a pista de dança. Quanto mais claro é o roteiro, mais fácil é para a equipe de vídeo estar no lugar certo na hora certa.',
      'O som é parte essencial do vídeo. Discursos, homenagens e brindes ganham outra dimensão quando a fala é registrada com clareza, e por isso a equipe planeja a captação de áudio de acordo com as condições do local, que podem variar bastante entre um auditório, uma igreja e um salão de festa.',
      'Depois do evento, o material passa por edição. A turma pode combinar com a equipe o estilo do vídeo e os momentos que gostaria de ver em destaque, e a entrega digital facilita o compartilhamento com as famílias e os amigos que não puderam estar presentes.',
      'A escolha do que filmar depende do que é mais importante para a turma. Há turmas que priorizam a colação de grau e os discursos, outras que preferem registrar principalmente o jantar e o baile, e outras que querem acompanhar a formatura inteira. A equipe ajuda a comissão a decidir o formato mais adequado à programação e ao orçamento, apresentando as opções de cobertura de forma clara.',
      'O material é entregue em formato digital, e a forma de entrega é combinada com a comissão. A filmagem pode ser combinada com os demais serviços de fotografia em um pacote integrado, e o orçamento é personalizado conforme os eventos escolhidos e o formato do vídeo desejado.',
    ],
    extraSection: {
      title: 'Foto e vídeo: por que pensar nos dois juntos?',
      text: 'Foto e vídeo contam a mesma história de formas diferentes. A fotografia congela o instante e rende imagens para o álbum, as redes sociais e os porta-retratos; o vídeo guarda o movimento e o som. Quando os dois são planejados juntos, a turma evita escolhas conflitantes de roteiro, de horários e de posicionamento, e o resultado final tem coerência visual: a mesma história contada em duas linguagens. Por isso, a filmagem da Pixi é oferecida como complemento da cobertura fotográfica, e a equipe ajuda a turma a definir o que faz sentido incluir em cada evento.',
    },
    included: [
      'Filmagem de colação de grau, colação festiva, jantar e baile, conforme o pacote',
      'Planejamento integrado com a cobertura fotográfica',
      'Registro de discursos, homenagens e momentos da festa',
      'Vídeo de melhores momentos, quando incluído no pacote',
      'Equipamento profissional adequado a ambientes de pouca luz',
      'Entrega em formato digital, combinada com a comissão',
    ],
    steps: [
      {
        title: 'Alinhamento com a comissão',
        text: 'Definimos quais eventos serão filmados e o formato de vídeo desejado pela turma.',
      },
      {
        title: 'Planejamento integrado',
        text: 'Alinhamos o roteiro de foto e vídeo para que as duas frentes atuem sem interferir uma na outra.',
      },
      {
        title: 'Filmagem do evento',
        text: 'A equipe registra a cerimônia, o jantar e o baile conforme o roteiro combinado.',
      },
      {
        title: 'Edição e entrega digital',
        text: 'O material é editado, conforme o combinado, e entregue em formato digital.',
      },
    ],
    faqs: [
      {
        question: 'A filmagem substitui a fotografia?',
        answer:
          'Não. A filmagem é um complemento da cobertura fotográfica: o vídeo acrescenta movimento e som, e as fotos continuam sendo o registro principal do evento.',
      },
      {
        question: 'Quais eventos podem ser filmados?',
        answer:
          'Colação de grau, colação festiva, jantar de gala e baile, conforme o roteiro combinado com a comissão e o que a instituição ou o espaço permite.',
      },
      {
        question: 'O que é o vídeo de melhores momentos?',
        answer:
          'É uma edição que reúne os trechos mais marcantes do evento, com imagem e som, em uma narrativa única, pensada para ser compartilhada com a turma e com as famílias.',
      },
      {
        question: 'Foto e vídeo são planejados juntos?',
        answer:
          'Sim. A cobertura é integrada: foto e vídeo seguem o mesmo roteiro e são alinhados antes do evento, para que uma frente não atrapalhe a outra.',
      },
      {
        question: 'Como é feita a entrega do vídeo?',
        answer:
          'O material é entregue em formato digital, e a forma de entrega é combinada com a comissão durante o planejamento.',
      },
      {
        question: 'Como solicitar um orçamento?',
        answer:
          'O orçamento é personalizado, de acordo com os eventos escolhidos e o formato do vídeo. Basta entrar em contato pelo WhatsApp e contar como será a formatura da sua turma.',
      },
    ],
    galleryAlts: [],
  },
}
