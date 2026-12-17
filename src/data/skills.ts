import type { SkillGroup } from './types'

export const skills: SkillGroup[] = [
  {
    name: { fr: 'IA et LLM', en: 'AI and LLMs' },
    items: [
      { fr: 'Systèmes multi-agents', en: 'Multi-agent systems' },
      'LangGraph',
      'LangChain',
      'RAG',
      'MCP',
      'NLP',
      'Prompt engineering',
      'PyTorch',
      'scikit-learn',
      'TensorFlow Lite',
    ],
    learning: ['Hugging Face Transformers', 'Keras'],
  },
  {
    name: { fr: 'Données', en: 'Data' },
    items: ['Python', 'pandas', 'SQL', 'PostgreSQL', 'Oracle', 'InfluxDB', 'ChromaDB', 'MQTT'],
    learning: ['Spark', 'Kafka', 'Power BI'],
  },
  {
    name: { fr: 'Développement', en: 'Development' },
    items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'Django REST', 'React', 'Vite', 'Playwright'],
  },
  {
    name: { fr: 'Cloud et DevOps', en: 'Cloud and DevOps' },
    items: ['AWS', 'Docker', 'Docker Compose', 'Git', 'GitHub Actions', 'Linux', 'Nginx', 'Gunicorn'],
  },
  {
    name: { fr: 'Sécurité et conformité', en: 'Security and compliance' },
    items: [
      { fr: 'KYC / LCB-FT', en: 'KYC / AML-CFT' },
      { fr: 'Traçabilité des IA', en: 'AI traceability' },
      { fr: 'Loi CNDP', en: 'CNDP data protection law' },
      'EBIOS RM',
      'Security Onion',
      { fr: 'Sécurité réseau', en: 'Network security' },
    ],
  },
]

/** Bandeau défilant sous le hero : les outils les plus représentatifs. */
export const marquee = [
  'Python',
  'LangGraph',
  'LangChain',
  'MCP',
  'FastAPI',
  'PyTorch',
  'scikit-learn',
  'pandas',
  'PostgreSQL',
  'ChromaDB',
  'InfluxDB',
  'MQTT',
  'React',
  'Docker',
  'GitHub Actions',
  'AWS',
]
