import type { Project } from './types'

const GH = 'https://github.com/mohamed-943'

const all: Project[] = [
  {
    slug: 'batteries-ve',
    title: { fr: 'Anomalies des batteries de véhicules électriques', en: 'Electric vehicle battery anomaly detection' },
    summary: {
      fr: 'Repérer les surchauffes et les dérives des batteries à partir des données de charge de 20 véhicules, et prévenir avant que la température ne devienne critique.',
      en: 'Spotting battery overheating and drift from the charging data of 20 vehicles, and warning before the temperature becomes critical.',
    },
    period: { fr: '2026 / 2027 (en cours)', en: '2026 / 2027 (ongoing)' },
    context: {
      fr: 'Projet PIC · 5e année Big Data & IA, HESTIM · équipe de 4 · encadrant M. Gilchris',
      en: 'PIC project · 5th year Big Data & AI, HESTIM · team of 4 · supervised by Mr Gilchris',
    },
    domains: ['data', 'ai'],
    cover: 'battery',
    featured: true,
    problem: {
      fr: 'Le système de gestion de la batterie (BMS) enregistre tout pendant la charge, mais des millions de mesures brutes ne disent pas quel véhicule est à risque, ni à quel moment il faut intervenir. Il fallait transformer ces données en alertes fiables, données assez tôt pour agir.',
      en: 'The battery management system (BMS) records everything during charging, but millions of raw readings do not say which vehicle is at risk or when to step in. The goal was to turn this data into reliable alerts, raised early enough to act.',
    },
    approach: [
      {
        fr: 'Données publiques « Battery Charging Data of On-Road Electric Vehicles » : BMS de 20 véhicules BAIC EU500, de juillet 2019 à novembre 2021. 16,1 millions de mesures fusionnées en Parquet, 0,23 % de lignes retirées au nettoyage, 30 855 sessions de charge décrites par 22 variables.',
        en: 'Public dataset “Battery Charging Data of On-Road Electric Vehicles”: BMS data from 20 BAIC EU500 vehicles, July 2019 to November 2021. 16.1 million readings merged into Parquet, 0.23% of rows removed during cleaning, 30,855 charging sessions described by 22 variables.',
      },
      {
        fr: 'Mon rôle, l’analyse exploratoire : seuils de surchauffe à 45 °C et 48 °C (99e et 99,9e centiles), effet de la saison (médiane de 28 °C en janvier, 41 °C en juillet), et repérage du véhicule 9, dont l’écart de tension dérive peu à peu : 10,2 % de ses sessions dépassent 60 mV, contre moins de 0,5 % pour les autres.',
        en: 'My part, the exploratory analysis: overheating thresholds at 45 °C and 48 °C (99th and 99.9th percentiles), seasonal effect (median of 28 °C in January, 41 °C in July), and spotting vehicle 9, whose voltage gap drifts over time: 10.2% of its sessions exceed 60 mV, against under 0.5% for the others.',
      },
      {
        fr: 'Modèles de l’équipe : XGBoost prédit la température (MAE 0,52 °C, R² 0,984) ; une régression logistique sur les 15 premières minutes de charge donne l’alerte précoce ; Isolation Forest repère les sessions anormales. Séparation entraînement / test par véhicule, pour ne pas évaluer un modèle sur une batterie qu’il a déjà vue.',
        en: 'Team models: XGBoost predicts temperature (MAE 0.52 °C, R² 0.984); a logistic regression on the first 15 minutes of charging raises the early alert; Isolation Forest flags abnormal sessions. Train / test split by vehicle, so that no model is evaluated on a battery it has already seen.',
      },
      {
        fr: 'Mon rôle, la décision : choix des seuils d’alerte, fusion des détecteurs par vote, et tableau de bord Streamlit.',
        en: 'My part, the decision layer: choosing the alert thresholds, merging the detectors by vote, and the Streamlit dashboard.',
      },
      {
        fr: 'Validation sur de vraies pannes, avec les données de Zhang et al. (Nature Communications, 2023 : 347 véhicules, dont 55 en panne) : 15 véhicules défaillants détectés sur 22, AUROC de 0,76.',
        en: 'Validation on real failures, using the data from Zhang et al. (Nature Communications, 2023: 347 vehicles, 55 of which failed): 15 of 22 failing vehicles detected, AUROC of 0.76.',
      },
      {
        fr: 'MLOps : Git et GitHub (branches, Pull Requests), MLflow (4 modèles enregistrés), 66 tests pytest, GitHub Actions et Docker ; suivi de la dérive avec Evidently AI en cours.',
        en: 'MLOps: Git and GitHub (branches, Pull Requests), MLflow (4 registered models), 66 pytest tests, GitHub Actions and Docker; drift monitoring with Evidently AI in progress.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Des mesures du BMS aux alertes : trois détecteurs, fusionnés par vote.',
        en: 'From BMS readings to alerts: three detectors, merged by vote.',
      },
      nodes: [
        { id: 'bms', label: 'BMS', sub: { fr: '20 véhicules', en: '20 vehicles' }, col: 0, row: 1 },
        { id: 'pq', label: 'Parquet', sub: { fr: '16,1 M mesures', en: '16.1 M readings' }, col: 1, row: 1 },
        { id: 'sess', label: 'Sessions', sub: { fr: '30 855 · 22 var.', en: '30,855 · 22 vars' }, col: 2, row: 1 },
        { id: 'xgb', label: { fr: 'Température', en: 'Temperature' }, sub: 'XGBoost', col: 3, row: 0 },
        {
          id: 'early',
          label: { fr: 'Alerte précoce', en: 'Early alert' },
          sub: { fr: '15 premières min', en: 'first 15 min' },
          col: 3,
          row: 1,
        },
        { id: 'iso', label: { fr: 'Anomalies', en: 'Anomalies' }, sub: 'Isolation Forest', col: 3, row: 2 },
        { id: 'vote', label: 'Vote', sub: { fr: 'seuils d’alerte', en: 'alert thresholds' }, col: 4, row: 1, accent: true },
        { id: 'dash', label: { fr: 'Tableau de bord', en: 'Dashboard' }, sub: 'Streamlit', col: 5, row: 1 },
      ],
      edges: [
        ['bms', 'pq'],
        ['pq', 'sess'],
        ['sess', 'xgb'],
        ['sess', 'early'],
        ['sess', 'iso'],
        ['xgb', 'vote'],
        ['early', 'vote'],
        ['iso', 'vote'],
        ['vote', 'dash'],
      ],
    },
    stack: ['Python', 'pandas', 'XGBoost', 'scikit-learn', 'MLflow', 'Streamlit', 'Docker', 'GitHub Actions'],
    metrics: [
      { value: { fr: '16,1 M', en: '16.1 M' }, label: { fr: 'mesures de BMS analysées', en: 'BMS readings analysed' } },
      { value: '32 min', label: { fr: 'd’avance (médiane) sur les 45 °C', en: 'of warning (median) before 45 °C' } },
      { value: { fr: '87 %', en: '87%' }, label: { fr: 'de rappel pour l’alerte précoce', en: 'recall for the early alert' } },
      { value: '15 / 22', label: { fr: 'pannes réelles détectées (AUROC 0,76)', en: 'real failures detected (AUROC 0.76)' } },
    ],
    lessons: [],
    repoPublished: false,
    screenshots: [],
  },
  {
    slug: 'j-one-robot',
    title: { fr: 'J-ONE — un robot humanoïde qui converse', en: 'J-ONE — a humanoid robot that holds a conversation' },
    summary: {
      fr: 'Le robot Unitree G1 de l’école écoute, comprend et répond à voix haute, en français et en anglais, sans clavier ni écran.',
      en: 'The school’s Unitree G1 robot listens, understands and answers aloud, in French and English, with no keyboard or screen.',
    },
    period: { fr: 'oct. – déc. 2026', en: 'Oct – Dec 2026' },
    context: { fr: 'Projet d’école, HESTIM · équipe de 4', en: 'School project, HESTIM · team of 4' },
    domains: ['ai'],
    cover: 'voice',
    problem: {
      fr: 'Faire converser un robot humanoïde en temps réel, avec un calcul embarqué limité (Jetson Orin), une salle bruyante et une connexion pas toujours disponible. Le robot ne doit ni répondre à ses propres paroles, ni réagir aux conversations autour de lui, ni toucher au contrôle moteur.',
      en: 'Make a humanoid robot hold a real-time conversation with limited onboard compute (Jetson Orin), a noisy room and a connection that is not always there. The robot must not answer its own voice, react to people talking nearby, or touch motor control.',
    },
    approach: [
      {
        fr: 'Pipeline vocal découpé en modules : détection de parole (Silero VAD), transcription locale (Whisper large-v3-turbo), filtre, LLM, synthèse vocale (Piper), lecture sur le haut-parleur du robot.',
        en: 'Voice pipeline split into modules: speech detection (Silero VAD), local transcription (Whisper large-v3-turbo), filter, LLM, speech synthesis (Piper), playback on the robot’s speaker.',
      },
      {
        fr: 'Whisper compilé avec CUDA (whisper.cpp) pour tourner sur le GPU de la Jetson : une phrase de 3 s est transcrite en 0,8 s au lieu de 3,4 à 4,6 s sur le processeur.',
        en: 'Whisper compiled with CUDA (whisper.cpp) to run on the Jetson GPU: a 3 s sentence is transcribed in 0.8 s instead of 3.4 to 4.6 s on the CPU.',
      },
      {
        fr: 'Routeur LLM : Claude Haiku dans le cloud, bascule automatique sur Qwen3 4B en local (Ollama) si la réponse tarde ou si le réseau tombe. Seul le texte part dans le cloud, jamais l’audio.',
        en: 'LLM router: Claude Haiku in the cloud, automatic fallback to a local Qwen3 4B (Ollama) when the answer is slow or the network drops. Only text goes to the cloud, never audio.',
      },
      {
        fr: 'Réponse lue phrase par phrase pendant que le LLM écrit la suite, pour réduire l’attente. Barge-in : on peut interrompre le robot pendant qu’il parle, et ses propres mots sont reconnus comme de l’écho.',
        en: 'Answers are spoken sentence by sentence while the LLM writes the rest, to cut waiting time. Barge-in: the robot can be interrupted while speaking, and its own words are recognised as echo.',
      },
      {
        fr: 'Chaque réglage décidé sur une mesure : fenêtre d’analyse de Whisper, silence de fin de phrase, une phrase de contexte par langue pour que « Sibo » soit bien reconnu.',
        en: 'Every setting decided on a measurement: Whisper’s analysis window, end-of-sentence silence, one context sentence per language so that “Sibo” is recognised.',
      },
      {
        fr: 'Volet recherche : un Transformer de reconnaissance vocale écrit à la main (3,6 M de paramètres, loss CTC), entraîné de zéro sur 894 h de parole. Son WER passe de 72,5 % à 43,3 % sur le test officiel.',
        en: 'Research track: a hand-written speech recognition Transformer (3.6M parameters, CTC loss), trained from scratch on 894 h of speech. Its WER drops from 72.5% to 43.3% on the official test set.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Tout tourne sur la Jetson du robot, sauf le LLM principal ; sans Internet, le LLM local prend le relais.',
        en: 'Everything runs on the robot’s Jetson except the main LLM; without Internet, the local LLM takes over.',
      },
      nodes: [
        { id: 'mic', label: { fr: 'Micro G1', en: 'G1 mic' }, sub: 'Silero VAD', col: 0, row: 0.5 },
        { id: 'stt', label: { fr: 'Transcription', en: 'Transcription' }, sub: 'Whisper · GPU', col: 1, row: 0.5 },
        { id: 'filter', label: { fr: 'Filtre', en: 'Filter' }, sub: { fr: 'bruit, écho', en: 'noise, echo' }, col: 2, row: 0.5 },
        {
          id: 'router',
          label: { fr: 'Routeur', en: 'Router' },
          sub: { fr: 'bascule auto', en: 'auto fallback' },
          col: 3,
          row: 0.5,
          accent: true,
        },
        { id: 'cloud', label: 'Claude Haiku', sub: 'cloud', col: 4, row: 0 },
        { id: 'local', label: 'Qwen3 4B', sub: 'Ollama · local', col: 4, row: 1 },
        { id: 'tts', label: { fr: 'Voix', en: 'Voice' }, sub: 'Piper · PlayStream', col: 5, row: 0.5 },
      ],
      edges: [
        ['mic', 'stt'],
        ['stt', 'filter'],
        ['filter', 'router'],
        ['router', 'cloud'],
        ['router', 'local'],
        ['cloud', 'tts'],
        ['local', 'tts'],
      ],
    },
    stack: [
      'Python',
      'Whisper',
      'Silero VAD',
      'Claude API',
      'Ollama · Qwen3',
      'Piper TTS',
      'PyTorch',
      'pytest',
      'Jetson Orin',
      'Unitree SDK',
    ],
    metrics: [
      { value: '1,6 %', label: { fr: 'de WER sur le corpus du robot', en: 'WER on the robot corpus' } },
      { value: '0,8 s', label: { fr: 'pour transcrire une phrase de 3 s', en: 'to transcribe a 3 s sentence' } },
      { value: '16/16', label: { fr: 'commandes « Sibo… » reconnues', en: '“Sibo…” commands recognised' } },
      { value: '104', label: { fr: 'tests automatiques, sans matériel', en: 'automated tests, no hardware needed' } },
    ],
    lessons: [
      {
        fr: 'Mesurer avant d’optimiser : plusieurs intuitions se sont révélées fausses, comme donner le seul mot « Sibo » à Whisper, qui le faisait disparaître des transcriptions.',
        en: 'Measure before optimising: several hunches turned out wrong, such as giving Whisper the single word “Sibo”, which made it vanish from transcripts.',
      },
      {
        fr: 'L’embarqué impose ses contraintes : il a fallu compiler whisper.cpp et contourner un gestionnaire de paquets cassé. La portabilité des dépendances se vérifie dès le départ.',
        en: 'Embedded hardware sets its own rules: we had to compile whisper.cpp and work around a broken package manager. Dependency portability must be checked from day one.',
      },
      {
        fr: 'Les données d’abord : le même modèle a divisé son erreur par deux avec 47 fois plus de données.',
        en: 'Data first: the same model halved its error with 47 times more data.',
      },
    ],
    repo: `${GH}/projet-J-ONE`,
    repoPublished: true,
    screenshots: [],
  },
  {
    slug: 'aws-microservices',
    title: { fr: 'Du monolithe aux microservices sur AWS', en: 'From monolith to microservices on AWS' },
    summary: {
      fr: 'Une application de gestion de fournisseurs de café, d’abord en un seul bloc sur une VM, découpée en deux microservices conteneurisés sur ECS Fargate. Chaque nouvelle version est livrée automatiquement en blue/green, sans interruption de service.',
      en: 'A coffee supplier management app, first running as a single block on a VM, split into two containerised microservices on ECS Fargate. Every new version ships automatically with blue/green deployment, with no service interruption.',
    },
    period: { fr: 'déc. 2026', en: 'Dec 2026' },
    context: { fr: 'HESTIM · module DevOps & MLOps', en: 'HESTIM · DevOps & MLOps course' },
    domains: ['cloud', 'web'],
    cover: 'cloud',
    problem: {
      fr: 'Tant que l’application tient en un seul bloc sur une machine virtuelle, la moindre mise à jour impose de tout redéployer, et la partie client ne peut pas monter en charge sans le reste. Il fallait la découper, l’automatiser et la livrer sans coupure.',
      en: 'As long as the app is a single block on a virtual machine, every update means redeploying everything, and the customer side cannot scale on its own. It had to be split, automated and shipped without downtime.',
    },
    approach: [
      {
        fr: 'Conteneurisation des deux services (client en lecture seule, administration) avec Docker, images versionnées dans Amazon ECR.',
        en: 'Containerised both services (read-only customer side, administration) with Docker, with versioned images in Amazon ECR.',
      },
      {
        fr: 'Déploiement sur ECS Fargate, sur deux zones de disponibilité, derrière un Application Load Balancer : routage de /admin/* vers le service employé, restreint à une IP autorisée.',
        en: 'Deployed on ECS Fargate across two availability zones, behind an Application Load Balancer: /admin/* is routed to the employee service and restricted to an allowed IP.',
      },
      {
        fr: 'Pipeline CI/CD : un push d’image dans ECR déclenche CodePipeline, puis CodeDeploy bascule le trafic en blue/green, avec rollback possible.',
        en: 'CI/CD pipeline: pushing an image to ECR triggers CodePipeline, then CodeDeploy shifts traffic blue/green, with rollback available.',
      },
      {
        fr: 'Passage de 1 à 3 tâches pour le service client sans redéploiement ; estimation des coûts avec AWS Pricing Calculator et pilotage d’un budget cloud limité.',
        en: 'Scaled the customer service from 1 to 3 tasks without redeploying; estimated costs with AWS Pricing Calculator and worked within a limited cloud budget.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Une nouvelle image dans ECR suffit : la livraison blue/green est automatique.',
        en: 'A new image in ECR is all it takes: the blue/green release is automatic.',
      },
      nodes: [
        { id: 'img', label: 'Images', sub: 'Docker', col: 0, row: 0 },
        { id: 'ecr', label: 'ECR', sub: { fr: 'images versionnées', en: 'versioned images' }, col: 1, row: 0 },
        { id: 'pipe', label: 'CodePipeline', sub: { fr: 'déclenché au push', en: 'triggered on push' }, col: 2, row: 0 },
        { id: 'deploy', label: 'CodeDeploy', sub: 'blue/green', col: 3, row: 0, accent: true },
        { id: 'users', label: { fr: 'Utilisateurs', en: 'Users' }, sub: 'HTTP', col: 2, row: 1 },
        { id: 'alb', label: 'ALB', sub: '/admin/* → admin', col: 3, row: 1 },
        { id: 'ecs', label: 'ECS Fargate', sub: { fr: '2 services · 2 AZ', en: '2 services · 2 AZs' }, col: 4, row: 0.5 },
        { id: 'db', label: 'MySQL', sub: 'Amazon RDS', col: 5, row: 0.5 },
      ],
      edges: [
        ['img', 'ecr'],
        ['ecr', 'pipe'],
        ['pipe', 'deploy'],
        ['deploy', 'ecs'],
        ['users', 'alb'],
        ['alb', 'ecs'],
        ['ecs', 'db'],
      ],
    },
    stack: ['AWS ECS Fargate', 'ECR', 'ALB', 'CodePipeline', 'CodeDeploy', 'Docker', 'Node.js', 'MySQL · RDS', 'CI/CD'],
    metrics: [
      { value: '2', label: { fr: 'microservices conteneurisés', en: 'containerised microservices' } },
      { value: '2', label: { fr: 'zones de disponibilité', en: 'availability zones' } },
      { value: '1 → 3', label: { fr: 'tâches client, sans redéploiement', en: 'customer tasks, no redeploy' } },
      { value: '0', label: { fr: 'coupure pendant les livraisons', en: 'downtime during releases' } },
    ],
    lessons: [],
    repoPublished: false,
    credential: {
      label: { fr: 'Badge AWS Academy (Credly)', en: 'AWS Academy badge (Credly)' },
      url: 'https://www.credly.com/badges/1b064b53-716f-4d18-8d47-91d7617c7491/public_url',
    },
    screenshots: [
      {
        src: '/projects/aws-microservices/architecture.webp',
        alt: {
          fr: 'Architecture AWS : ALB, services ECS Fargate client et employé, base RDS MySQL, chaîne ECR, CodePipeline et CodeDeploy en blue/green',
          en: 'AWS architecture: ALB, customer and employee ECS Fargate services, RDS MySQL database, ECR, CodePipeline and CodeDeploy blue/green chain',
        },
      },
    ],
  },
  {
    slug: 'devsecops',
    title: { fr: 'Intégration DevSecOps : analyse SAST et DAST', en: 'DevSecOps integration: SAST and DAST analysis' },
    summary: {
      fr: 'Audit de sécurité d’une application conteneurisée, corrections à la source et pipeline Jenkins qui bloque la livraison en cas de risque. Félicitations du jury.',
      en: 'Security audit of a containerised application, root-cause fixes and a Jenkins pipeline that blocks delivery when a risk is found. Commended by the jury.',
    },
    period: '2026',
    context: {
      fr: 'Projet de fin d’année · Master 1 Cyberdéfense des SI (double diplôme HESTIM / INSA Lyon) · félicitations du jury',
      en: 'End-of-year project · Master 1 in Information Systems Cyberdefence (HESTIM / INSA Lyon double degree) · commended by the jury',
    },
    domains: ['security', 'cloud'],
    cover: 'devsecops',
    problem: {
      fr: 'Une application React / Django / PostgreSQL livrée en conteneurs peut cacher des failles à chaque niveau : le code, les dépendances, les images Docker et l’application en fonctionnement. Il fallait les mesurer, les corriger à la source, puis empêcher qu’elles reviennent à la livraison suivante.',
      en: 'A React / Django / PostgreSQL app shipped in containers can hide flaws at every level: the code, the dependencies, the Docker images and the running application. They had to be measured, fixed at the source, then kept from coming back with the next release.',
    },
    approach: [
      {
        fr: 'Audit complet : analyse statique du code (SAST, SonarQube), des dépendances (SCA, pip-audit et npm audit), des images et Dockerfiles (Trivy), et de l’application en fonctionnement (DAST, OWASP ZAP).',
        en: 'Full audit: static code analysis (SAST, SonarQube), dependencies (SCA, pip-audit and npm audit), images and Dockerfiles (Trivy), and the running application (DAST, OWASP ZAP).',
      },
      {
        fr: 'Corrections ciblées sur les causes plutôt que sur les symptômes : build multi-étapes, images minimales, utilisateur non root.',
        en: 'Fixes aimed at causes rather than symptoms: multi-stage builds, minimal images, non-root user.',
      },
      {
        fr: 'Résultat : 66 % et 84 % de vulnérabilités en moins sur les images Docker.',
        en: 'Result: 66% and 84% fewer vulnerabilities in the Docker images.',
      },
      {
        fr: 'Pipeline Jenkins avec 5 Security Gates : la livraison est bloquée dès qu’un contrôle signale un risque.',
        en: 'Jenkins pipeline with 5 Security Gates: delivery is blocked as soon as a check reports a risk.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Chaque contrôle est une barrière : un risque détecté bloque la livraison.',
        en: 'Each check is a gate: a detected risk blocks the release.',
      },
      nodes: [
        { id: 'code', label: 'Code', sub: 'React · Django', col: 0, row: 0.5 },
        { id: 'sast', label: 'SAST', sub: 'SonarQube', col: 1, row: 0 },
        { id: 'sca', label: 'SCA', sub: 'pip-audit · npm audit', col: 1, row: 1 },
        { id: 'img', label: 'Images', sub: 'Trivy', col: 2, row: 0.5 },
        { id: 'dast', label: 'DAST', sub: 'OWASP ZAP', col: 3, row: 0.5 },
        { id: 'gates', label: 'Security Gates', sub: { fr: '5 · Jenkins', en: '5 · Jenkins' }, col: 4, row: 0.5, accent: true },
        { id: 'ship', label: { fr: 'Livraison', en: 'Release' }, sub: 'Docker Compose', col: 5, row: 0.5 },
      ],
      edges: [
        ['code', 'sast'],
        ['code', 'sca'],
        ['sast', 'img'],
        ['sca', 'img'],
        ['img', 'dast'],
        ['dast', 'gates'],
        ['gates', 'ship'],
      ],
    },
    stack: ['SonarQube', 'OWASP ZAP', 'Trivy', 'pip-audit', 'npm audit', 'Jenkins', 'Docker', 'Docker Compose'],
    metrics: [
      {
        value: { fr: '66 % · 84 %', en: '66% · 84%' },
        label: { fr: 'de vulnérabilités en moins sur les images', en: 'fewer vulnerabilities in the images' },
      },
      { value: '5', label: { fr: 'Security Gates dans Jenkins', en: 'Security Gates in Jenkins' } },
      { value: '4', label: { fr: 'types d’analyse : SAST, SCA, images, DAST', en: 'kinds of analysis: SAST, SCA, images, DAST' } },
    ],
    lessons: [],
    repoPublished: false,
    screenshots: [],
  },
  {
    slug: 'shopsmart',
    title: { fr: 'ShopSmart : gestion agile d’un projet e-commerce', en: 'ShopSmart: agile management of an e-commerce project' },
    summary: {
      fr: 'Un projet e-commerce mené en Scrum dans Jira, sur 3 sprints d’une semaine, où j’ai tenu le rôle de Scrum Master.',
      en: 'An e-commerce project run with Scrum in Jira, over 3 one-week sprints, where I was the Scrum Master.',
    },
    period: '2025 / 2026',
    context: {
      fr: 'HESTIM · module Management de projets agiles · équipe de 4 · Scrum Master',
      en: 'HESTIM · Agile project management course · team of 4 · Scrum Master',
    },
    domains: ['pm'],
    cover: 'scrum',
    problem: {
      fr: 'Faire avancer une équipe de 4 sur un projet e-commerce : transformer le besoin en backlog clair, estimer l’effort, livrer par itérations courtes et rendre l’avancement visible pour tous.',
      en: 'Moving a team of 4 forward on an e-commerce project: turning the need into a clear backlog, estimating effort, delivering in short iterations and making progress visible to everyone.',
    },
    approach: [
      {
        fr: 'Projet Scrum dans Jira : backlog de 9 User Stories avec critères d’acceptation, estimées en Story Points (suite de Fibonacci, Planning Poker).',
        en: 'Scrum project in Jira: a backlog of 9 User Stories with acceptance criteria, estimated in Story Points (Fibonacci scale, Planning Poker).',
      },
      {
        fr: '3 sprints d’une semaine, tableau Scrum et burndown chart ; sprint planning, daily stand-ups, sprint review et rétrospective.',
        en: '3 one-week sprints, Scrum board and burndown chart; sprint planning, daily stand-ups, sprint review and retrospective.',
      },
      {
        fr: 'Rôle de Scrum Master : animation des cérémonies, levée des obstacles, courte formation de l’équipe à Jira, ajustements du backlog.',
        en: 'Scrum Master role: running the ceremonies, removing blockers, a short Jira training for the team, backlog adjustments.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Le cycle Scrum, joué 3 fois : un sprint d’une semaine à chaque tour.',
        en: 'The Scrum cycle, run 3 times: one week-long sprint per round.',
      },
      nodes: [
        { id: 'backlog', label: 'Backlog', sub: '9 User Stories', col: 0, row: 0 },
        { id: 'poker', label: { fr: 'Estimation', en: 'Estimation' }, sub: 'Planning Poker', col: 1, row: 0 },
        { id: 'plan', label: 'Sprint planning', sub: 'Jira', col: 2, row: 0 },
        { id: 'sprint', label: 'Sprint', sub: { fr: '1 semaine · daily', en: '1 week · daily' }, col: 3, row: 0, accent: true },
        { id: 'review', label: 'Review', sub: 'burndown', col: 4, row: 0 },
        { id: 'retro', label: { fr: 'Rétrospective', en: 'Retrospective' }, sub: { fr: 'ajustements', en: 'adjustments' }, col: 5, row: 0 },
      ],
      edges: [
        ['backlog', 'poker'],
        ['poker', 'plan'],
        ['plan', 'sprint'],
        ['sprint', 'review'],
        ['review', 'retro'],
      ],
    },
    stack: ['Jira', 'Scrum'],
    metrics: [
      { value: '9', label: { fr: 'User Stories estimées', en: 'estimated User Stories' } },
      { value: '3', label: { fr: 'sprints d’une semaine', en: 'one-week sprints' } },
      { value: '4', label: { fr: 'personnes dans l’équipe', en: 'people on the team' } },
    ],
    lessons: [],
    repoPublished: false,
    screenshots: [],
  },
  {
    slug: 'reputation-check',
    title: { fr: 'Vérification de réputation KYC / LCB-FT', en: 'KYC / AML reputation screening' },
    summary: {
      fr: 'Un agent IA qui produit en 20 à 40 secondes un rapport de risque complet sur une personne ou une entreprise, à partir de sa seule identité.',
      en: 'An AI agent that produces a full risk report on a person or company in 20 to 40 seconds, from their identity alone.',
    },
    period: { fr: 'mai – juil. 2026', en: 'May – Jul 2026' },
    context: {
      fr: 'Stage ingénieur IA · plateforme RegTech de conformité financière · Casablanca',
      en: 'AI engineering internship · RegTech financial compliance platform · Casablanca',
    },
    domains: ['ai', 'data', 'security'],
    cover: 'reputation',
    featured: true,
    problem: {
      fr: 'Les analystes conformité vérifiaient la réputation des clients à la main : listes de sanctions, personnes politiquement exposées, presse, réseaux sociaux. Long, incomplet, difficile à justifier en audit, et piégé par les homonymes.',
      en: 'Compliance analysts checked client reputation by hand: sanctions lists, politically exposed persons, press, social media. Slow, incomplete, hard to justify in an audit, and fooled by namesakes.',
    },
    approach: [
      {
        fr: 'Collecte parallèle sur quatre familles de sources (sanctions OpenSanctions, PEP Wikidata, presse, réseaux sociaux), avec repli automatique quand une source tombe ou atteint son quota.',
        en: 'Parallel collection from four source families (OpenSanctions sanctions, Wikidata PEPs, press, social media), with automatic fallback when a source fails or hits its quota.',
      },
      {
        fr: 'Résolution d’identité avant toute analyse, pour écarter les homonymes : verrou sur le nom de famille, fusion et dédoublonnage des sources qui se recoupent.',
        en: 'Identity resolution before any analysis, to rule out namesakes: surname lock, merging and de-duplication of overlapping sources.',
      },
      {
        fr: 'Orchestrateur et quatre agents spécialisés (presse, légal, social, validation) qui travaillent sur la même identité résolue.',
        en: 'An orchestrator and four specialised agents (press, legal, social, validation) working on the same resolved identity.',
      },
      {
        fr: 'Classement des articles par catégorie de risque, avec lecture du contexte pour ne pas signaler un expert anti-blanchiment comme suspect.',
        en: 'Articles sorted by risk category, with context reading so that an anti-money-laundering expert is not flagged as a suspect.',
      },
      {
        fr: 'Score pondéré sur 4 facteurs (sanctions/PEP 40 %, volume négatif 25 %, gravité 20 %, fraîcheur et crédibilité 15 %), plafonné automatiquement en cas de sanction active.',
        en: 'Weighted score on 4 factors (sanctions/PEP 40%, negative volume 25%, severity 20%, recency and credibility 15%), automatically capped when an active sanction exists.',
      },
      {
        fr: 'Synthèse rédigée par un LLM (Llama via Groq) avec texte de repli, et journal d’audit de chaque appel IA. Chaque source a été qualifiée au regard de la loi marocaine sur les données personnelles (CNDP).',
        en: 'Summary written by an LLM (Llama via Groq) with a fallback text, and an audit log of every AI call. Each source was assessed against Moroccan personal data law (CNDP).',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Pipeline en 5 étapes : collecte tolérante aux pannes, identité, agents, score, synthèse auditée.',
        en: '5-stage pipeline: fault-tolerant collection, identity, agents, score, audited summary.',
      },
      nodes: [
        {
          id: 'id',
          label: { fr: 'Identité', en: 'Identity' },
          sub: { fr: 'nom, pays, date', en: 'name, country, date' },
          col: 0,
          row: 1.5,
        },
        { id: 'sanc', label: 'Sanctions', sub: 'OpenSanctions', col: 1, row: 0 },
        { id: 'pep', label: 'PEP', sub: 'Wikidata', col: 1, row: 1 },
        { id: 'press', label: { fr: 'Presse', en: 'Press' }, sub: 'Playwright', col: 1, row: 2 },
        { id: 'social', label: { fr: 'Réseaux', en: 'Social' }, sub: { fr: 'sociaux', en: 'media' }, col: 1, row: 3 },
        {
          id: 'resolve',
          label: { fr: 'Résolution', en: 'Resolution' },
          sub: { fr: 'anti-homonymes', en: 'namesake filter' },
          col: 2,
          row: 1.5,
        },
        { id: 'orch', label: { fr: 'Orchestrateur', en: 'Orchestrator' }, sub: { fr: '4 agents', en: '4 agents' }, col: 3, row: 1.5 },
        {
          id: 'nlp',
          label: { fr: 'Analyse', en: 'Analysis' },
          sub: { fr: 'catégories de risque', en: 'risk categories' },
          col: 4,
          row: 0.75,
        },
        { id: 'score', label: 'Score', sub: { fr: '4 facteurs', en: '4 factors' }, col: 4, row: 2.25, accent: true },
        { id: 'llm', label: { fr: 'Synthèse', en: 'Summary' }, sub: 'Llama · Groq', col: 5, row: 1.5 },
        { id: 'audit', label: { fr: 'Rapport', en: 'Report' }, sub: 'PDF + audit', col: 6, row: 1.5 },
      ],
      edges: [
        ['id', 'sanc'],
        ['id', 'pep'],
        ['id', 'press'],
        ['id', 'social'],
        ['sanc', 'resolve'],
        ['pep', 'resolve'],
        ['press', 'resolve'],
        ['social', 'resolve'],
        ['resolve', 'orch'],
        ['orch', 'nlp'],
        ['orch', 'score'],
        ['nlp', 'score'],
        ['score', 'llm'],
        ['nlp', 'llm'],
        ['llm', 'audit'],
      ],
    },
    stack: ['Node.js 24', 'Express', 'React 18', 'Vite', 'PostgreSQL', 'Playwright', 'Groq · Llama', 'Git'],
    metrics: [
      { value: '20–40 s', label: { fr: 'par rapport complet', en: 'per full report' } },
      { value: '4', label: { fr: 'facteurs de risque pondérés', en: 'weighted risk factors' } },
      { value: '49', label: { fr: 'tests unitaires', en: 'unit tests' } },
      { value: '8', label: { fr: 'scénarios de bout en bout', en: 'end-to-end scenarios' } },
    ],
    lessons: [
      {
        fr: 'Une seule source mal reliée suffit à créer des faux positifs : deux API qui se recoupaient comptaient deux fois la même personne.',
        en: 'One badly linked source is enough to create false positives: two overlapping APIs counted the same person twice.',
      },
      {
        fr: 'Calibrer les délais d’attente par source, pas globalement, a stabilisé le temps de réponse.',
        en: 'Tuning timeouts per source, not globally, stabilised the response time.',
      },
      {
        fr: 'En conformité, la traçabilité compte autant que la précision : chaque appel IA doit pouvoir être rejoué et justifié.',
        en: 'In compliance, traceability matters as much as accuracy: every AI call must be replayable and justifiable.',
      },
    ],
    repo: `${GH}/reputation-check`,
    repoPublished: false,
    confidentiality: {
      fr: 'Code propriétaire de l’entreprise d’accueil : seule une description d’architecture sera publiée, sans données ni code source.',
      en: 'Proprietary code of the host company: only an architecture description will be published, with no data or source code.',
    },
    screenshots: [],
  },
  {
    slug: 'orientation-clinique',
    title: { fr: 'Orientation clinique multi-agents', en: 'Multi-agent clinical triage' },
    summary: {
      fr: 'Un workflow d’agents qui propose une orientation à partir de symptômes, mais ne rend aucun rapport tant qu’un médecin ne l’a pas validé.',
      en: 'An agent workflow that suggests a triage from symptoms, but releases no report until a physician has approved it.',
    },
    period: { fr: 'juin 2026', en: 'June 2026' },
    context: {
      fr: 'Projet académique encadré par le Pr. Mohamed Youssfi',
      en: 'Academic project supervised by Prof. Mohamed Youssfi',
    },
    domains: ['ai'],
    cover: 'clinical',
    problem: {
      fr: 'Un assistant médical ne doit jamais décider seul. Il fallait un système multi-agents utile au médecin, qui s’arrête à l’endroit exact où l’humain doit trancher, puis reprend sans perdre son état.',
      en: 'A medical assistant must never decide on its own. The goal was a multi-agent system useful to the physician, that stops exactly where a human must decide, then resumes without losing its state.',
    },
    approach: [
      {
        fr: 'Graphe LangGraph à superviseur central : Supervisor → DiagnosticAgent → PhysicianReview → ReportAgent.',
        en: 'LangGraph graph with a central supervisor: Supervisor → DiagnosticAgent → PhysicianReview → ReportAgent.',
      },
      {
        fr: 'Validation humaine par interrupt_before : le graphe se met en pause avant la revue du médecin, puis reprend avec sa décision.',
        en: 'Human approval through interrupt_before: the graph pauses before the physician review, then resumes with their decision.',
      },
      {
        fr: 'État partagé typé (TypedDict) et checkpointer SQLite : une consultation interrompue reprend là où elle s’était arrêtée.',
        en: 'Typed shared state (TypedDict) and a SQLite checkpointer: an interrupted consultation resumes where it stopped.',
      },
      {
        fr: 'Outils médicaux (symptom_lookup, red_flags_check) servis par un serveur MCP indépendant en FastAPI, avec repli si le serveur ne répond pas.',
        en: 'Medical tools (symptom_lookup, red_flags_check) served by a standalone FastAPI MCP server, with a fallback if the server does not respond.',
      },
      {
        fr: 'API FastAPI de 6 endpoints, interface React de 4 écrans, et tests pytest qui simulent le LLM pour vérifier le routage sur 3 cas cliniques.',
        en: 'A 6-endpoint FastAPI API, a 4-screen React interface, and pytest tests that mock the LLM to check routing on 3 clinical cases.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Le graphe s’interrompt avant la revue médicale et reprend avec la décision du médecin.',
        en: 'The graph pauses before the medical review and resumes with the physician’s decision.',
      },
      nodes: [
        { id: 'ui', label: { fr: 'Interface', en: 'Interface' }, sub: 'React', col: 0, row: 1 },
        { id: 'api', label: 'API', sub: 'FastAPI', col: 1, row: 1 },
        { id: 'sup', label: { fr: 'Superviseur', en: 'Supervisor' }, sub: 'LangGraph', col: 2, row: 1 },
        { id: 'diag', label: { fr: 'Diagnostic', en: 'Diagnosis' }, sub: 'gpt-4o-mini', col: 3, row: 0 },
        { id: 'mcp', label: { fr: 'Serveur MCP', en: 'MCP server' }, sub: 'red_flags_check', col: 3, row: 2 },
        { id: 'doc', label: { fr: 'Revue médecin', en: 'Physician review' }, sub: 'interrupt_before', col: 4, row: 1, accent: true },
        { id: 'rep', label: { fr: 'Rapport', en: 'Report' }, sub: 'ReportAgent', col: 5, row: 1 },
        { id: 'db', label: { fr: 'État', en: 'State' }, sub: 'SQLite', col: 5, row: 2 },
      ],
      edges: [
        ['ui', 'api'],
        ['api', 'sup'],
        ['sup', 'diag'],
        ['diag', 'mcp'],
        ['mcp', 'diag'],
        ['diag', 'doc'],
        ['doc', 'rep'],
        ['rep', 'db'],
        ['sup', 'db'],
      ],
    },
    stack: ['LangGraph', 'FastAPI', 'MCP', 'React', 'Vite', 'SQLite', 'pytest', 'Docker Compose'],
    metrics: [
      { value: '4', label: { fr: 'agents et nœuds de décision', en: 'agents and decision nodes' } },
      { value: '6', label: { fr: 'endpoints API', en: 'API endpoints' } },
      { value: '3', label: { fr: 'cas cliniques testés', en: 'clinical cases tested' } },
      { value: '1', label: { fr: 'validation humaine obligatoire', en: 'mandatory human approval' } },
    ],
    lessons: [
      {
        fr: 'Simuler le LLM dans les tests rend le routage vérifiable et rapide.',
        en: 'Mocking the LLM in tests makes routing fast and verifiable.',
      },
      {
        fr: 'Isoler les outils dans un serveur MCP permet de les faire évoluer sans toucher au graphe.',
        en: 'Isolating tools in an MCP server lets them evolve without touching the graph.',
      },
    ],
    repo: `${GH}/medical-multiagent`,
    repoPublished: false,
    screenshots: [],
  },
  {
    slug: 'sentinel',
    title: { fr: 'SENTINEL — anomalies IoT en zone portuaire', en: 'SENTINEL — IoT anomaly detection in a port area' },
    summary: {
      fr: 'Une chaîne temps réel qui repère incendies, fuites de gaz et intrusions dans les mesures de capteurs, et les affiche sur un tableau de bord.',
      en: 'A real-time pipeline that spots fires, gas leaks and intrusions in sensor readings, and shows them on a dashboard.',
    },
    period: '2026',
    context: {
      fr: 'Projet PACTE · équipe de 4 · encadrants M. Gilchris et Mme Bouhaddou',
      en: 'PACTE project · team of 4 · supervised by Mr Gilchris and Ms Bouhaddou',
    },
    domains: ['data', 'ai'],
    cover: 'sentinel',
    problem: {
      fr: 'Dans un port, un incendie ou une fuite chimique doit être détecté en secondes, alors que les capteurs produisent du bruit en continu et qu’aucune étiquette d’anomalie n’existe à l’avance.',
      en: 'In a port, a fire or chemical leak must be detected within seconds, while sensors produce constant noise and no anomaly labels exist in advance.',
    },
    approach: [
      {
        fr: 'Architecture en 5 couches : capteurs IoT → broker MQTT (Mosquitto) → détection Isolation Forest → InfluxDB Cloud (AWS) → tableau de bord Flask et API REST.',
        en: '5-layer architecture: IoT sensors → MQTT broker (Mosquitto) → Isolation Forest detection → InfluxDB Cloud (AWS) → Flask dashboard and REST API.',
      },
      {
        fr: 'Pipeline de traitement en 7 étapes sur 405 184 mesures : nettoyage, 27 variables dérivées, scoring, export.',
        en: '7-step processing pipeline over 405,184 readings: cleaning, 27 derived features, scoring, export.',
      },
      {
        fr: 'Six scénarios d’anomalies simulés pour mesurer le rappel par type de risque.',
        en: 'Six simulated anomaly scenarios to measure recall per risk type.',
      },
      {
        fr: 'Seuils fixés par percentiles pour limiter les fausses alertes, et corroboration entre plusieurs capteurs pour l’intrusion.',
        en: 'Percentile-based thresholds to limit false alarms, and cross-sensor corroboration for intrusions.',
      },
      {
        fr: 'Repli automatique sur des données simulées si la base cloud est indisponible ; migration de Streamlit vers Flask pour un tableau de bord de 7 pages.',
        en: 'Automatic fallback to simulated data if the cloud database is down; migration from Streamlit to Flask for a 7-page dashboard.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Cinq couches, de la mesure brute à l’alerte affichée.',
        en: 'Five layers, from raw reading to displayed alert.',
      },
      nodes: [
        { id: 'sens', label: { fr: 'Capteurs', en: 'Sensors' }, sub: { fr: 'gaz, T°, fumée', en: 'gas, temp., smoke' }, col: 0, row: 1 },
        { id: 'mqtt', label: 'MQTT', sub: 'Mosquitto', col: 1, row: 1 },
        { id: 'feat', label: 'Features', sub: { fr: '27 variables', en: '27 features' }, col: 2, row: 1 },
        { id: 'iso', label: 'Isolation Forest', sub: { fr: '200 arbres', en: '200 trees' }, col: 3, row: 1, accent: true },
        { id: 'influx', label: 'InfluxDB', sub: 'AWS us-east-1', col: 4, row: 0 },
        { id: 'sim', label: { fr: 'Repli', en: 'Fallback' }, sub: { fr: 'données simulées', en: 'simulated data' }, col: 4, row: 2 },
        { id: 'flask', label: 'Dashboard', sub: { fr: 'Flask · 7 pages', en: 'Flask · 7 pages' }, col: 5, row: 1 },
      ],
      edges: [
        ['sens', 'mqtt'],
        ['mqtt', 'feat'],
        ['feat', 'iso'],
        ['iso', 'influx'],
        ['influx', 'flask'],
        ['sim', 'flask'],
      ],
    },
    stack: ['Python', 'MQTT · Mosquitto', 'scikit-learn', 'InfluxDB Cloud', 'AWS', 'Flask', 'pandas'],
    metrics: [
      { value: { fr: '405 184', en: '405,184' }, label: { fr: 'mesures traitées', en: 'readings processed' } },
      {
        value: { fr: '99,1–99,8 %', en: '99.1–99.8%' },
        label: { fr: 'rappel sur les scénarios critiques', en: 'recall on critical scenarios' },
      },
      {
        value: { fr: '73 → 91 %', en: '73 → 91%' },
        label: { fr: 'rappel intrusion après corroboration', en: 'intrusion recall after corroboration' },
      },
      { value: '200–400 ms', label: { fr: 'temps de réponse de l’API', en: 'API response time' } },
    ],
    lessons: [
      {
        fr: 'Un détecteur non supervisé ne vaut que par ses seuils : les percentiles ont réduit le bruit sans perdre les incendies.',
        en: 'An unsupervised detector is only as good as its thresholds: percentiles cut the noise without missing fires.',
      },
      {
        fr: 'Croiser plusieurs capteurs a davantage amélioré l’intrusion que changer de modèle.',
        en: 'Cross-checking several sensors improved intrusion detection more than changing the model.',
      },
    ],
    repo: `${GH}/sentinel-iot`,
    repoPublished: false,
    screenshots: [],
  },
  {
    slug: 'docmind-rag',
    title: { fr: 'DocMind — questions-réponses sur PDF', en: 'DocMind — question answering over PDFs' },
    summary: {
      fr: 'On dépose un PDF, on pose une question, la réponse cite les passages du document qui la justifient.',
      en: 'Drop a PDF, ask a question, and the answer cites the passages of the document that support it.',
    },
    period: { fr: 'mars 2026', en: 'March 2026' },
    context: { fr: 'Projet personnel', en: 'Personal project' },
    domains: ['ai'],
    cover: 'rag',
    problem: {
      fr: 'Chercher une information précise dans un long PDF prend du temps, et un LLM seul invente quand il ne sait pas. La réponse doit s’appuyer sur le document.',
      en: 'Finding a precise fact in a long PDF takes time, and an LLM alone makes things up when it does not know. The answer must rely on the document.',
    },
    approach: [
      { fr: 'Extraction du texte avec PyPDF2 puis découpage en passages.', en: 'Text extraction with PyPDF2, then splitting into chunks.' },
      { fr: 'Embeddings OpenAI stockés dans ChromaDB.', en: 'OpenAI embeddings stored in ChromaDB.' },
      {
        fr: 'Récupération des 5 passages les plus proches de la question, transmis à GPT-4o avec LangChain.',
        en: 'Retrieval of the 5 chunks closest to the question, passed to GPT-4o with LangChain.',
      },
      {
        fr: 'Interface Streamlit pour charger un document et dialoguer.',
        en: 'Streamlit interface to upload a document and chat with it.',
      },
      {
        fr: 'Prochaines étapes : persistance des index, autres formats (DOCX, pages web), tests d’évaluation des réponses.',
        en: 'Next steps: persistent indexes, more formats (DOCX, web pages), answer evaluation tests.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Indexation une fois, puis récupération des 5 meilleurs passages à chaque question.',
        en: 'Index once, then retrieve the 5 best chunks for every question.',
      },
      nodes: [
        { id: 'pdf', label: 'PDF', sub: 'PyPDF2', col: 0, row: 0 },
        { id: 'chunk', label: { fr: 'Passages', en: 'Chunks' }, sub: { fr: 'découpage', en: 'splitting' }, col: 1, row: 0 },
        { id: 'emb', label: 'Embeddings', sub: 'OpenAI', col: 2, row: 0 },
        { id: 'chroma', label: 'ChromaDB', sub: { fr: 'index vectoriel', en: 'vector index' }, col: 3, row: 0.5 },
        { id: 'q', label: 'Question', sub: 'Streamlit', col: 2, row: 1 },
        { id: 'top', label: 'Top-5', sub: 'retriever', col: 4, row: 0.5, accent: true },
        { id: 'gpt', label: { fr: 'Réponse', en: 'Answer' }, sub: 'GPT-4o', col: 5, row: 0.5 },
      ],
      edges: [
        ['pdf', 'chunk'],
        ['chunk', 'emb'],
        ['emb', 'chroma'],
        ['q', 'chroma'],
        ['chroma', 'top'],
        ['top', 'gpt'],
      ],
    },
    stack: ['LangChain', 'ChromaDB', 'OpenAI embeddings', 'GPT-4o', 'Streamlit', 'PyPDF2'],
    metrics: [
      { value: 'top-5', label: { fr: 'passages envoyés au modèle', en: 'chunks sent to the model' } },
      { value: '1', label: { fr: 'document à la fois, pour l’instant', en: 'document at a time, for now' } },
    ],
    lessons: [
      {
        fr: 'Le découpage des passages influence plus la qualité des réponses que le choix du modèle.',
        en: 'How documents are chunked affects answer quality more than the choice of model.',
      },
    ],
    repo: `${GH}/DocMind`,
    repoPublished: true,
    screenshots: [],
  },
  {
    slug: 'energie-menage',
    title: { fr: 'Consommation électrique d’un ménage', en: 'Household electricity consumption' },
    summary: {
      fr: 'Profilage et analyse de 2,07 millions de mesures relevées chaque minute pendant près de 4 ans.',
      en: 'Profiling and analysis of 2.07 million readings taken every minute for almost 4 years.',
    },
    period: { fr: 'févr. 2026', en: 'Feb 2026' },
    context: {
      fr: 'Projet PACTE · équipe de 4 · encadrants Mme Lahlou et M. Gilchris',
      en: 'PACTE project · team of 4 · supervised by Ms Lahlou and Mr Gilchris',
    },
    domains: ['data'],
    cover: 'energy',
    problem: {
      fr: 'Le jeu de données UCI contient des trous et des valeurs extrêmes. Avant toute analyse, il fallait comprendre d’où venaient les manques et décider comment les traiter sans fausser les tendances.',
      en: 'The UCI dataset contains gaps and extreme values. Before any analysis, we had to understand where the missing data came from and decide how to handle it without distorting trends.',
    },
    approach: [
      {
        fr: 'Méthode CRISP-DM, de la compréhension des données à la restitution.',
        en: 'CRISP-DM method, from data understanding to reporting.',
      },
      {
        fr: 'Profilage avec pandas : 1,25 % de valeurs manquantes, regroupées en coupures longues qui trahissent une panne du système de mesure.',
        en: 'Profiling with pandas: 1.25% missing values, grouped into long gaps that reveal a failure of the metering system.',
      },
      {
        fr: 'Interpolation linéaire sur les trous courts et étude séparée des valeurs extrêmes.',
        en: 'Linear interpolation on short gaps and a separate study of extreme values.',
      },
      {
        fr: 'Analyse exploratoire des séries temporelles : tendances, saisonnalité, profils journaliers et hebdomadaires.',
        en: 'Exploratory time-series analysis: trends, seasonality, daily and weekly profiles.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Du fichier brut aux profils de consommation, selon CRISP-DM.',
        en: 'From the raw file to consumption profiles, following CRISP-DM.',
      },
      nodes: [
        { id: 'raw', label: { fr: 'Données UCI', en: 'UCI data' }, sub: { fr: '2 075 259 lignes', en: '2,075,259 rows' }, col: 0, row: 0 },
        { id: 'prof', label: { fr: 'Profilage', en: 'Profiling' }, sub: 'pandas', col: 1, row: 0 },
        {
          id: 'miss',
          label: { fr: 'Manques', en: 'Missing data' },
          sub: { fr: '1,25 % · panne', en: '1.25% · outage' },
          col: 2,
          row: 0,
          accent: true,
        },
        { id: 'interp', label: 'Interpolation', sub: { fr: 'linéaire', en: 'linear' }, col: 3, row: 0 },
        { id: 'eda', label: 'EDA', sub: { fr: 'séries temporelles', en: 'time series' }, col: 4, row: 0 },
        { id: 'out', label: { fr: 'Profils', en: 'Profiles' }, sub: { fr: 'jour · saison', en: 'day · season' }, col: 5, row: 0 },
      ],
      edges: [
        ['raw', 'prof'],
        ['prof', 'miss'],
        ['miss', 'interp'],
        ['interp', 'eda'],
        ['eda', 'out'],
      ],
    },
    stack: ['Python', 'pandas', 'Matplotlib', 'Jupyter', 'CRISP-DM'],
    metrics: [
      { value: { fr: '2,07 M', en: '2.07 M' }, label: { fr: 'mesures à la minute', en: 'minute-level readings' } },
      { value: '47', label: { fr: 'mois couverts', en: 'months covered' } },
      { value: { fr: '1,25 %', en: '1.25%' }, label: { fr: 'de valeurs manquantes diagnostiquées', en: 'missing values diagnosed' } },
    ],
    lessons: [
      {
        fr: 'Regarder la forme des trous avant de les combler : ici, ils racontaient une panne, pas du hasard.',
        en: 'Look at the shape of the gaps before filling them: here they told the story of an outage, not chance.',
      },
    ],
    repo: `${GH}/household-energy-eda`,
    repoPublished: false,
    screenshots: [],
  },
  {
    slug: 'agent-trading',
    title: { fr: 'Agent de trading d’options autonome', en: 'Autonomous options trading agent' },
    summary: {
      fr: 'Un agent IA qui décide et passe seul des ordres sur options, sur un compte d’entraînement Alpaca de 100 000 $.',
      en: 'An AI agent that decides and places options orders on its own, on a $100,000 Alpaca paper trading account.',
    },
    period: { fr: 'août – sept. 2026', en: 'Aug – Sep 2026' },
    context: {
      fr: 'Hackathon lablab.ai × Alpaca · environ 3 000 participants · en équipe',
      en: 'lablab.ai × Alpaca hackathon · about 3,000 participants · team project',
    },
    domains: ['ai'],
    cover: 'trading',
    problem: {
      fr: 'En une semaine, sans expérience préalable du trading, construire un agent capable de lire le marché, choisir une position sur options et l’exécuter sans intervention humaine.',
      en: 'In one week, with no prior trading experience, build an agent able to read the market, choose an options position and execute it without human intervention.',
    },
    approach: [
      {
        fr: 'Agent autonome connecté à l’API Alpaca en paper trading (aucun argent réel).',
        en: 'Autonomous agent connected to the Alpaca API in paper trading (no real money).',
      },
      {
        fr: 'Boucle de décision : lecture des données de marché, choix d’une stratégie sur options, passage et suivi des ordres.',
        en: 'Decision loop: read market data, choose an options strategy, place and track orders.',
      },
      {
        fr: 'Chaque membre de l’équipe a construit son propre agent ; le plus rentable a été retenu pour la soumission.',
        en: 'Each team member built their own agent; the most profitable one was chosen for the submission.',
      },
      {
        fr: 'Projet conçu, testé et soumis dans les délais du hackathon.',
        en: 'Designed, tested and submitted within the hackathon deadline.',
      },
    ],
    pipeline: {
      caption: {
        fr: 'Une boucle autonome : observer, décider, exécuter, suivre.',
        en: 'An autonomous loop: observe, decide, execute, track.',
      },
      nodes: [
        { id: 'mkt', label: { fr: 'Marché', en: 'Market' }, sub: { fr: 'données Alpaca', en: 'Alpaca data' }, col: 0, row: 0 },
        { id: 'agent', label: { fr: 'Agent IA', en: 'AI agent' }, sub: { fr: 'décision', en: 'decision' }, col: 1, row: 0, accent: true },
        { id: 'order', label: { fr: 'Ordres', en: 'Orders' }, sub: 'options', col: 2, row: 0 },
        { id: 'pf', label: { fr: 'Portefeuille', en: 'Portfolio' }, sub: { fr: 'paper 100 k$', en: 'paper $100k' }, col: 3, row: 0 },
      ],
      edges: [
        ['mkt', 'agent'],
        ['agent', 'order'],
        ['order', 'pf'],
      ],
    },
    // TODO(Mohamed) : préciser le langage, le modèle utilisé et la stratégie retenue.
    stack: ['API Alpaca', 'Paper trading', 'Claude Code'],
    metrics: [
      {
        value: { fr: '7 jours', en: '7 days' },
        label: { fr: 'de la feuille blanche à la soumission', en: 'from blank page to submission' },
      },
      { value: { fr: '~3 000', en: '~3,000' }, label: { fr: 'participants au hackathon', en: 'hackathon participants' } },
    ],
    lessons: [
      {
        fr: 'Apprendre un domaine nouveau vite, avec un agent qui reste prudent par construction.',
        en: 'Learning a new field fast, with an agent that stays cautious by design.',
      },
    ],
    repo: `${GH}/aplaca_hackhatton`,
    repoPublished: true,
    screenshots: [],
  },
]

// Ordre d'affichage : projet en cours d'abord, puis du plus marquant au plus ancien.
const ORDER = [
  'batteries-ve',
  'reputation-check',
  'j-one-robot',
  'aws-microservices',
  'devsecops',
  'orientation-clinique',
  'sentinel',
  'shopsmart',
  'docmind-rag',
  'energie-menage',
  'agent-trading',
]
export const projects: Project[] = ORDER.map((slug) => {
  const p = all.find((x) => x.slug === slug)
  if (!p) throw new Error(`projet inconnu : ${slug}`)
  return p
})
if (projects.length !== all.length) throw new Error('projects.ts : un projet manque dans ORDER')

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
