/**
 * Trajetória, competências e formação.
 * Períodos: preencha `period` apenas com datas reais (ex.: '2024 — Atual').
 */

export type Experience = {
  organization: string
  role: string
  period: string
  highlights: readonly string[]
}

export const experiences: readonly Experience[] = [
  {
    organization: 'ForceOne',
    role: 'Cloud & DevOps — Estágio',
    period: 'Atual',
    highlights: [
      'Infraestrutura AWS',
      'Automação de processos',
      'Redes e arquitetura Cloud',
      'Segurança e gerenciamento de ambientes',
      'Monitoramento e FinOps',
    ],
  },
  {
    organization: 'Fórmula UFMG',
    role: 'Subgrupo de Eletrônica',
    period: 'Atual',
    highlights: [
      'Desenvolvimento de sistemas eletrônicos',
      'Sistemas embarcados',
      'Instrumentação e sensores',
      'Integração entre hardware e software',
      'Eletrônica automotiva',
      'Testes e validação',
    ],
  },
  {
    organization: 'Monitoria acadêmica',
    role: 'BCC-701 Programação de Computadores I / BCC-104 Algoritmos e Programação',
    period: 'Set 2025 — Fev 2026',
    highlights: [
      'Auxílio a estudantes no aprendizado de lógica de programação',
      'Estruturas básicas de programação',
      'Resolução de problemas computacionais',
      'Implementação de algoritmos em Python',
    ],
  },
  {
    organization: 'TerraLab',
    role: 'DataMLOps — Primeira experiência',
    period: 'Jun 2025 — Fev 2026',
    highlights: [
      'Atuação com DataMLOps',
      'Ingresso após processo seletivo com 5 sprints semanais',
      'Git, GitLab CI/CD, Linux e Docker',
      'Deploy e backups na Google Cloud (GCP)',
    ],
  },
]

export type SkillDomain = {
  number: string
  title: string
  items: readonly string[]
}

export const skillDomains: readonly SkillDomain[] = [
  {
    number: '01',
    title: 'Eletrônica e sistemas embarcados',
    items: [
      'Microcontroladores',
      'ESP32',
      'CAN Bus',
      'Sensores',
      'PCB',
      'PWM',
      'Instrumentação',
      'Sistemas embarcados',
      'Eletrônica',
      'Chicote',
    ],
  },
  {
    number: '02',
    title: 'Controle e automação',
    items: [
      'Sistemas digitais',
      'Máquinas de estados',
      'Automação de processos',
      'Integração de sistemas',
      'MatLab',
      'SolidWorks',
    ],
  },
  {
    number: '03',
    title: 'Cloud e infraestrutura',
    items: [
      'AWS',
      'Docker',
      'Redes',
      'IAM',
      'FinOps',
      'CI/CD',
      'EC2',
      'S3',
      'Lambda',
      'ECS',
      'CloudFormation',
      'WAF',
    ],
  },
  {
    number: '04',
    title: 'Desenvolvimento de software',
    items: ['Python', 'C', 'C++', 'Git', 'APIs', 'GitLab', 'Airflow', 'DataMLOps', 'Modelagem de dados'],
  },
]

export type Education = {
  institution: string
  institutionShort: string
  course: string
  degree: string
  status: string
}

export const education: readonly Education[] = [
  {
    institution: 'Universidade Federal de Minas Gerais',
    institutionShort: 'UFMG',
    course: 'Engenharia de Controle e Automação',
    degree: 'Graduação',
    status: 'Em andamento',
  },
]

export type Certification = {
  name: string
  issuer: string
  year?: string
  href?: string
}

/** Adicione certificações e cursos aqui — a seção aparece automaticamente. */
export const certifications: readonly Certification[] = []
