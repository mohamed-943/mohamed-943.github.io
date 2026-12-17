import type { Certification } from './types'

// Ajouter `url` vers la page de vérification (Coursera, Credly…) quand elle est disponible.
export const certifications: Certification[] = [
  {
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    date: { fr: 'juin 2026', en: 'Jun 2026' },
    year: 2026,
    domain: 'ai-data',
    featured: true,
  },
  { title: 'Tools for Data Science', issuer: 'IBM', date: { fr: 'juin 2026', en: 'Jun 2026' }, year: 2026, domain: 'ai-data' },
  { title: 'What is Data Science?', issuer: 'IBM', date: { fr: 'juin 2026', en: 'Jun 2026' }, year: 2026, domain: 'ai-data' },
  {
    title: 'Relational Database Administration (DBA)',
    issuer: 'IBM',
    date: { fr: 'août 2025', en: 'Aug 2025' },
    year: 2025,
    domain: 'databases',
    featured: true,
  },
  { title: 'Oracle Database Platform', issuer: 'LearnQuest', date: { fr: 'déc. 2024', en: 'Dec 2024' }, year: 2024, domain: 'databases' },
  {
    title: 'Oracle Database Foundations',
    issuer: 'LearnQuest',
    date: { fr: 'nov. 2024', en: 'Nov 2024' },
    year: 2024,
    domain: 'databases',
    featured: true,
  },
  { title: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', date: '', year: 0, domain: 'cloud-network', featured: true },
  {
    title: { fr: 'Support et sécurité des réseaux', en: 'Network Support and Security' },
    issuer: 'Cisco',
    date: { fr: 'avr. 2026', en: 'Apr 2026' },
    year: 2026,
    domain: 'cloud-network',
    featured: true,
  },
  {
    title: { fr: 'Notions de base sur les réseaux', en: 'Networking Basics' },
    issuer: 'Cisco',
    date: { fr: 'déc. 2025', en: 'Dec 2025' },
    year: 2025,
    domain: 'cloud-network',
  },
  {
    title: 'Hands-on Introduction to Linux Commands and Shell Scripting',
    issuer: 'IBM',
    date: { fr: 'nov. 2023', en: 'Nov 2023' },
    year: 2023,
    domain: 'cloud-network',
  },
  {
    title: 'Java Programming: Solving Problems with Software',
    issuer: 'Duke University',
    date: { fr: 'juin 2024', en: 'Jun 2024' },
    year: 2024,
    domain: 'programming',
  },
  {
    title: 'Programming Foundations with JavaScript, HTML and CSS',
    issuer: 'Duke University',
    date: { fr: 'févr. 2024', en: 'Feb 2024' },
    year: 2024,
    domain: 'programming',
  },
  {
    title: 'Introduction to Python Programming',
    issuer: 'University of Pennsylvania',
    date: { fr: 'janv. 2024', en: 'Jan 2024' },
    year: 2024,
    domain: 'programming',
  },
  {
    title: 'Project Planning: Putting It All Together',
    issuer: 'Google',
    date: { fr: 'juin 2026', en: 'Jun 2026' },
    year: 2026,
    domain: 'project-management',
    featured: true,
  },
  {
    title: { fr: 'Gestion de projet : les bases de la réussite', en: 'Project Management: The Basics for Success' },
    issuer: 'UC Irvine',
    date: { fr: 'nov. 2024', en: 'Nov 2024' },
    year: 2024,
    domain: 'project-management',
  },
]

export const inProgress = [
  { title: 'IBM AI Engineering', progress: { fr: '1 / 13 cours', en: '1 / 13 courses' } },
  { title: 'IBM Data Science', progress: { fr: '3 / 12 cours', en: '3 / 12 courses' } },
]
