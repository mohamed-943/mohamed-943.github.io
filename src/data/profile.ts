export const profile = {
  name: 'Mohamed Traoré',
  firstName: 'Mohamed',
  roles: ['AI Engineer', 'Data Engineer'],
  headline: {
    fr: 'Je conçois des systèmes d’IA agentique et des pipelines de données fiables, traçables et conformes.',
    en: 'I build agentic AI systems and data pipelines that are reliable, traceable and compliant.',
  },
  intro: {
    fr: 'Élève ingénieur en dernière année (IA & Big Data) à HESTIM Casablanca, en double diplôme avec un Master 2 Cyberdéfense des SI à l’UPHF. Mon dernier stage : un agent de vérification de réputation KYC / LCB-FT mis en service sur une plateforme de conformité financière.',
    en: 'Final-year engineering student (AI & Big Data) at HESTIM Casablanca, on a double degree with a Master’s in Information Systems Cyberdefence at UPHF (France). My last internship: a KYC / AML reputation-screening agent put into service on a financial compliance platform.',
  },
  availability: {
    fr: 'Stage PFE de 4 à 6 mois, dès février 2027',
    en: '4–6 month final-year internship, from February 2027',
  },
  mobility: {
    fr: 'Mobile au Maroc, en France et en Belgique',
    en: 'Open to Morocco, France and Belgium',
  },
  location: 'Casablanca',
  email: 'mohamednoordinetraore@gmail.com',
  phone: '+212 6 60 63 74 61',
  linkedin: 'https://www.linkedin.com/in/mohamed-traor%C3%A9-737547361',
  github: 'https://github.com/mohamed-943',
  photo: '/img/mohamed.jpg',
  cv: {
    ai: '/cv/CV_Mohamed_Traore_AI_Engineer.pdf',
    data: '/cv/CV_Mohamed_Traore_Data_Engineer.pdf',
  },
  languages: [
    { name: { fr: 'Français', en: 'French' }, level: { fr: 'courant', en: 'fluent' } },
    { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'intermédiaire (B1)', en: 'intermediate (B1)' } },
  ],
  education: [
    {
      title: {
        fr: 'Master 2 Cyberdéfense des Systèmes d’Information',
        en: 'Master’s degree in Information Systems Cyberdefence',
      },
      school: {
        fr: 'UPHF — Université Polytechnique Hauts-de-France (double diplôme)',
        en: 'UPHF — Université Polytechnique Hauts-de-France (double degree)',
      },
      period: { fr: 'nov. 2026 – 2027', en: 'Nov 2026 – 2027' },
      detail: {
        fr: 'Analyse de risques EBIOS RM (ANSSI), forensics réseau avec Security Onion, sécurité mobile Android.',
        en: 'EBIOS RM risk analysis (ANSSI), network forensics with Security Onion, Android mobile security.',
      },
    },
    {
      title: {
        fr: 'Diplôme d’ingénieur Informatique & IA, option IA & Big Data',
        en: 'Engineering degree in Computer Science & AI, AI & Big Data track',
      },
      school: 'HESTIM Engineering & Business School, Casablanca',
      period: { fr: 'promo 2027', en: 'class of 2027' },
      detail: {
        fr: 'Machine learning, big data, cloud AWS, développement logiciel, projets PACTE en équipe.',
        en: 'Machine learning, big data, AWS cloud, software development, PACTE team projects.',
      },
    },
  ],
} as const
