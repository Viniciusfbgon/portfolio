/**
 * Projetos do portfólio.
 *
 * Cada projeto tem um resumo (usado no card da home) e um estudo de caso opcional
 * (`caseStudy`). A página do projeto mostra SOMENTE as seções que tiverem conteúdo,
 * então basta preencher as chaves abaixo conforme o material for ficando disponível.
 *
 * Blocos aceitos em cada seção: texto, lista, imagem, código e links.
 * Imagens: coloque o arquivo em `public/projetos/<slug>/` e use o caminho relativo
 * (ex.: 'projetos/mainboard/pcb.jpg').
 *
 * Importante: não publicar informações confidenciais da equipe, da empresa ou de clientes.
 */

export type ProjectVisualKind = 'mainboard' | 'power' | 'pedal' | 'cloud'

export type CaseBlock =
  | { type: 'text'; text: string }
  | { type: 'list'; items: readonly string[] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'code'; language: string; code: string; caption?: string }
  | { type: 'links'; links: readonly { label: string; href: string }[] }

export const caseSections = [
  { key: 'overview', label: 'Visão geral' },
  { key: 'context', label: 'Contextualização do problema' },
  { key: 'goals', label: 'Objetivos' },
  { key: 'contribution', label: 'Minha contribuição' },
  { key: 'architecture', label: 'Arquitetura do sistema' },
  { key: 'operation', label: 'Funcionamento' },
  { key: 'decisions', label: 'Decisões de engenharia' },
  { key: 'technologies', label: 'Tecnologias utilizadas' },
  { key: 'implementation', label: 'Desenvolvimento e implementação' },
  { key: 'results', label: 'Testes e resultados' },
  { key: 'gallery', label: 'Galeria de imagens' },
  { key: 'links', label: 'Links relacionados' },
] as const

export type CaseSectionKey = (typeof caseSections)[number]['key']

export type GalleryImage = { src: string; alt: string; caption: string }

export type Project = {
  slug: string
  number: string
  title: string
  category: string
  summary: string
  technologies: readonly string[]
  visual: ProjectVisualKind
  /**
   * Foto real do projeto (substitui a ilustração quando existir).
   * `fit: 'contain'` mostra a imagem inteira sobre `background` (útil para renders 3D).
   */
  image?: { src: string; alt: string; fit?: 'cover' | 'contain'; background?: string }
  github?: string
  /** Fotos exibidas em carrossel na página do projeto (na ordem do desenvolvimento) */
  gallery?: readonly GalleryImage[]
  /** Página externa do projeto (site, demo, documentação) */
  link?: { label: string; href: string }
  /** Conteúdo do estudo de caso. A seção `technologies` é gerada a partir de `technologies`. */
  caseStudy?: Partial<Record<CaseSectionKey, readonly CaseBlock[]>>
}

export const projects: readonly Project[] = [
  {
    slug: 'pedal-eletronico',
    number: '01',
    title: 'Pedal Eletrônico | Fórmula UFMG',
    category: 'Instrumentação',
    summary:
      'Pedal do acelerador (APPS) do carro #05 da Fórmula UFMG, projetado para que os sinais do pedal cheguem até o motor de forma confiável.',
    technologies: ['APPS', 'Sensores Hall', 'Potenciômetro linear KPM12J', 'Instrumentação', 'FSAE'],
    visual: 'pedal',
    image: {
      src: 'projetos/pedal-eletronico/pedal-3d.png',
      alt: 'Modelo 3D do pedal eletrônico do acelerador, com braço, mola, sensor e base de fixação',
      fit: 'contain',
      background: '#e8ebef',
    },
    link: { label: 'Página do projeto', href: 'https://viniciusfbgon.github.io/pedais/' },
    caseStudy: {
      overview: [
        {
          type: 'text',
          text: 'Projeto do pedal do acelerador do carro #05 da Fórmula UFMG (APPS 2026), desenvolvido no subgrupo de Eletrônica. O APPS (Accelerator Pedal Position Sensor) é o sensor que informa ao sistema a posição do pedal.',
        },
      ],
      goals: [
        {
          type: 'text',
          text: 'Construir um pedal em que a transmissão dos sinais APPS, desde o pedal até o motor, seja confiável.',
        },
      ],
      context: [
        {
          type: 'text',
          text: 'O pedal usa dois sensores independentes. Pelo regulamento FSAE (regra T.4.2.3), os dois sinais devem ter inclinação e offset diferentes.',
        },
      ],
      architecture: [
        {
          type: 'text',
          text: 'O projeto compara duas arquiteturas candidatas para o sensor:',
        },
        {
          type: 'list',
          items: [
            'Sensor Hall: dois sensores Hall fixos, um em cada garfo do pivô, leem o ângulo de um ímã diametral que gira com o eixo do pedal.',
            'Potenciômetro linear: dois potenciômetros lineares KPM12J, um de cada lado, funcionam como bielas entre o braço do pedal e a base.',
          ],
        },
      ],
      operation: [
        {
          type: 'list',
          items: [
            'Hall: o eixo é travado no braço por um pino e gira em buchas, sem bielas. Cada ponta do eixo leva um ímã diametral, com o CI Hall a cerca de 1,5 mm. A leitura do ângulo do campo magnético é feita sem contato, portanto sem desgaste.',
            'Hall: o giro é espelhado. Um sensor vê o ímã girar no sentido horário e o outro no anti-horário, então o sentido de leitura (DIR) é programado de forma diferente em cada CI.',
            'Potenciômetro: uma ponta do sensor é presa no braço e a outra num garfo fixo na base. Ao girar o pedal, a distância entre as rótulas muda e o cursor do sensor se desloca.',
            'Potenciômetro: cada sensor é preso a um raio diferente do pivô, o que dá a cada um uma inclinação própria.',
          ],
        },
      ],
      decisions: [
        {
          type: 'list',
          items: [
            'Hall: o zero e a faixa de cada CI são programados para gerar inclinação e offset diferentes, atendendo à regra T.4.2.3.',
            'Hall: com 20° de curso, cada 1° de folga do ímã vira 5 pontos percentuais de diferença entre os sensores. Por isso o ímã precisa estar travado no eixo.',
            'Potenciômetro: com a biela perpendicular ao braço no meio do curso, o curso no sensor é ≈ 2·r·sen(Δθ/2), com erro de cerca de 0,1% em relação ao ângulo.',
            'Potenciômetro: rótulas nas duas pontas fazem o sensor trabalhar só na direção axial, sem carga lateral. Batentes e molas ficam no pedal, não no sensor.',
          ],
        },
      ],
      links: [
        {
          type: 'links',
          links: [
            { label: 'Página do projeto (APPS 2026)', href: 'https://viniciusfbgon.github.io/pedais/' },
            { label: 'Modelo interativo: pedal com sensor Hall', href: 'https://viniciusfbgon.github.io/pedais/pedais/pedal-hall.html' },
            { label: 'Modelo interativo: pedal com potenciômetro', href: 'https://viniciusfbgon.github.io/pedais/pedais/pedal-potenciometro.html' },
            { label: 'Apresentação: arquitetura dos sensores (.pptx)', href: 'https://viniciusfbgon.github.io/pedais/slides/APPS_2026_arquitetura_sensores.pptx' },
          ],
        },
      ],
    },
  },
  {
    slug: 'teste-de-carga',
    number: '02',
    title: 'Teste de Carga | Fórmula UFMG',
    category: 'Aquisição de dados',
    summary:
      'Aquisição em tempo real de tensão, corrente e potência de um motor, com envio por Wi-Fi a partir de um ESP32 e gráfico no computador.',
    technologies: ['ESP32', 'Wi-Fi', 'INA219', 'L298N', 'PCB', 'Dashboard'],
    visual: 'mainboard',
    image: {
      src: 'projetos/teste-de-carga/03-placa-soldada.jpg',
      alt: 'Placa do teste de carga soldada, com ESP32, sensor INA219 e driver L298N, ligada a uma fonte de bancada de 12 V',
    },
    gallery: [
      {
        src: 'projetos/teste-de-carga/01-esquematico.jpg',
        alt: 'Esquemático do circuito com ESP32, sensor INA219, driver L298N, ventoinha e alimentação de 12 V',
        caption: 'Etapa 1 — Montagem do esquemático',
      },
      {
        src: 'projetos/teste-de-carga/02-protoboard.jpg',
        alt: 'Circuito montado em protoboard com ESP32, sensor INA219, driver L298N e ventoinha, ao lado de fonte de bancada e osciloscópio',
        caption: 'Etapa 2 — Testes em protoboard',
      },
      {
        src: 'projetos/teste-de-carga/03-placa-soldada.jpg',
        alt: 'Placa final soldada com ESP32, sensor INA219 e driver L298N ligada a uma fonte de bancada de 12 V',
        caption: 'Etapa 3 — Soldagem final na placa',
      },
      {
        src: 'projetos/teste-de-carga/04-dashboard.jpg',
        alt: 'Dashboard no computador mostrando tensão, corrente e potência e um gráfico das três grandezas',
        caption: 'Dashboard com tensão, corrente e potência',
      },
    ],
    caseStudy: {
      overview: [
        {
          type: 'text',
          text: 'Sistema de teste de carga desenvolvido para a Fórmula UFMG 2026. Um ESP32 lê as grandezas elétricas do motor e envia os dados por Wi-Fi para um computador, onde são exibidos em tempo real.',
        },
      ],
      goals: [
        {
          type: 'text',
          text: 'Aquisitar em tempo real grandezas do motor — tensão, corrente e potência —, enviar esses dados por Wi-Fi pelo ESP32 e plotar um gráfico dessas grandezas físicas no computador.',
        },
      ],
      architecture: [
        {
          type: 'list',
          items: [
            'ESP32: controla a leitura e envia os dados por Wi-Fi.',
            'INA219: sensor de tensão e corrente, ligado ao ESP32 pelo barramento I2C (SDA/SCL).',
            'L298N: driver que aciona a carga.',
            'Alimentação de 12 V.',
            'Dashboard no computador: valores de tensão, corrente e potência e gráfico geral das três grandezas.',
          ],
        },
      ],
      implementation: [
        {
          type: 'text',
          text: 'O projeto passou por três etapas de desenvolvimento:',
        },
        {
          type: 'list',
          items: [
            'Montagem do esquemático.',
            'Testes em protoboard.',
            'Soldagem final na placa.',
          ],
        },
      ],
    },
  },
  {
    slug: 'power-distribution-module',
    number: '03',
    title: 'Power Distribution Module',
    category: 'Eletrônica',
    summary:
      'Distribuição, proteção e gerenciamento de energia dos sistemas elétricos de um veículo de competição.',
    technologies: ['PCB', 'Relés', 'MOSFETs', 'Eletrônica automotiva'],
    visual: 'power',
  },
  {
    slug: 'cloud-automation',
    number: '04',
    title: 'Cloud & Automation',
    category: 'Infraestrutura e automação',
    summary:
      'Projetos relacionados à infraestrutura em nuvem, redes e automação de processos.',
    technologies: ['AWS', 'Python', 'Docker', 'DevOps'],
    visual: 'cloud',
  },
]

export const projectHref = (slug: string) => `#/projetos/${slug}`

export const findProject = (slug: string) => projects.find((project) => project.slug === slug)
