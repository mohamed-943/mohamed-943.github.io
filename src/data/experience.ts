import type { Experience } from './types'

export const experiences: Experience[] = [
  {
    role: { fr: 'Stagiaire ingénieur IA', en: 'AI Engineer intern' },
    company: 'ScreenEdge Africa',
    sector: { fr: 'RegTech, conformité financière', en: 'RegTech, financial compliance' },
    place: 'Casablanca',
    period: { fr: 'mai – juil. 2026', en: 'May – Jul 2026' },
    points: [
      {
        fr: 'Conçu le module « Reputation Check » : orchestrateur et agents presse, légal, social et validation, intégrés à la plateforme de conformité.',
        en: 'Designed the “Reputation Check” module: an orchestrator plus press, legal, social and validation agents, integrated into the compliance platform.',
      },
      {
        fr: 'Construit la collecte parallèle tolérante aux pannes et la résolution d’identité contre les homonymes.',
        en: 'Built fault-tolerant parallel collection and identity resolution against namesakes.',
      },
      {
        fr: 'Développé un classifieur NLP en 5 langues et un score de risque pondéré ; chaque appel IA est tracé pour l’audit.',
        en: 'Developed a 5-language NLP classifier and a weighted risk score; every AI call is logged for audit.',
      },
      {
        fr: 'Validé le module par 49 tests unitaires, environ 20 tests d’intégration et 8 scénarios de bout en bout.',
        en: 'Validated the module with 49 unit tests, about 20 integration tests and 8 end-to-end scenarios.',
      },
    ],
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Playwright', 'Groq'],
  },
  {
    role: { fr: 'Stagiaire développeur full-stack', en: 'Full-stack developer intern' },
    company: 'Dabo Academy',
    sector: { fr: 'Éducation', en: 'Education' },
    place: { fr: 'en binôme', en: 'pair project' },
    period: { fr: 'été 2025 · 2 mois', en: 'Summer 2025 · 2 months' },
    points: [
      {
        fr: 'Refondu un site WordPress en application e-commerce, e-learning et événements : 12 entités modélisées en UML, tableau de bord d’administration.',
        en: 'Rebuilt a WordPress site as an e-commerce, e-learning and events application: 12 entities modelled in UML, admin dashboard.',
      },
      { fr: 'Intégré l’authentification JWT et le paiement Stripe.', en: 'Integrated JWT authentication and Stripe payments.' },
      {
        fr: 'Déployé en production avec Gunicorn, Nginx et HTTPS Let’s Encrypt, puis accéléré l’application par des index PostgreSQL.',
        en: 'Deployed to production with Gunicorn, Nginx and Let’s Encrypt HTTPS, then sped up the app with PostgreSQL indexes.',
      },
    ],
    stack: ['Django REST Framework', 'React', 'Material UI', 'PostgreSQL', 'Stripe', 'Nginx'],
  },
]
