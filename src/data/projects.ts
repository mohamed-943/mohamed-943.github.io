import type { Project } from './types'

const GH = 'https://github.com/mohamed-943'

export const projects: Project[] = [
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
        fr: 'Classifieur NLP multilingue (français, anglais, arabe, russe, chinois) : translittération, suppression des diacritiques, cinq catégories de risque et lecture du contexte pour ne pas signaler un expert anti-blanchiment comme suspect.',
        en: 'Multilingual NLP classifier (French, English, Arabic, Russian, Chinese): transliteration, diacritic stripping, five risk categories and context reading so that an anti-money-laundering expert is not flagged as a suspect.',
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
          label: { fr: 'Classifieur', en: 'Classifier' },
          sub: { fr: 'NLP · 5 langues', en: 'NLP · 5 languages' },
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
      { value: '5', label: { fr: 'langues analysées', en: 'languages analysed' } },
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
    featured: true,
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
    repo: `${GH}/docmind-rag`,
    repoPublished: false,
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
    repo: `${GH}/alpaca-trading-agent`,
    repoPublished: false,
    screenshots: [],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
