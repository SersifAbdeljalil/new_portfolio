// Projets tirés de github.com/SersifAbdeljalil.
// image : fichier à déposer dans public/projects/ (voir PROJECT_IMAGES.md).
// demo : lien en ligne, laisser vide s'il n'y en a pas.
// category : sert au filtre ('ia', 'web', 'iot').

const GH = 'https://github.com/SersifAbdeljalil'

export const CATEGORIES = [
  { id: 'all', label: 'Tous' },
  { id: 'ia', label: 'IA & Data' },
  { id: 'web', label: 'Web & Mobile' },
  { id: 'iot', label: 'IoT' },
]

export const PROJECTS = [
  {
    title: 'Consignation électrique LOTO',
    category: 'web',
    image: '/projects/consignation-loto.png',
    description:
      "Application mobile pour OCP qui remplace les procédures papier de consignation électrique : scan NFC des équipements, génération de PDF et notifications push.",
    tech: ['React Native', 'Expo', 'NFC', 'Node.js', 'MySQL', 'Docker', 'Jenkins'],
    github: `${GH}/consignation_App`,
    demo: '',
  },
  {
    title: 'Smart Glove – Langue des signes',
    category: 'iot',
    image: '/projects/smart-glove.png',
    description:
      'Gant connecté ESP32 qui reconnaît en temps réel des gestes de la langue des signes (ASL) grâce à un modèle Random Forest, avec interface web.',
    tech: ['ESP32', 'Capteurs', 'Scikit-learn', 'Flask', 'React'],
    github: `${GH}/smart-glove-sign`,
    demo: 'https://smart-glove-sign-uf6f.vercel.app',
  },
  {
    title: 'Agent de tri documentaire (OCR)',
    category: 'ia',
    image: '/projects/ocr-tri-documents.png',
    description:
      "Agent 100 % local pour cabinet comptable : lit des PDF, DOCX et images, les classe, extrait les champs clés et les range, avec validation humaine.",
    tech: ['Python', 'OCR', 'Classification', 'Streamlit', 'Pytest'],
    github: `${GH}/OCR_project`,
    demo: '',
  },
  {
    title: 'Agent de trading Ethereum (RL)',
    category: 'ia',
    image: '/projects/trading-rl.png',
    description:
      "Agent d'apprentissage par renforcement (PPO) entraîné sur l'historique du prix de l'Ethereum, avec backtesting et visualisation des décisions.",
    tech: ['Python', 'PPO', 'TensorFlow', 'Pandas', 'Backtesting'],
    github: `${GH}/Crypto_Trading_Bot`,
    demo: '',
  },
  {
    title: 'CV Analyzer IA',
    category: 'ia',
    image: '/projects/cv-analyzer.png',
    description:
      "Analyse automatique de CV par Intelligence Artificielle, avec un chatbot qui répond aux questions grâce à l'API Groq.",
    tech: ['LLM', 'API Groq', 'PHP', 'MySQL', 'JavaScript'],
    github: `${GH}/CV_analyse`,
    demo: '',
  },
  {
    title: 'Gestion hospitalière',
    category: 'web',
    image: '/projects/hospital-management.png',
    description:
      'Système web pour cliniques : patients, rendez-vous avec détection de conflits, dossiers médicaux, facturation et confirmations PDF.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'JWT'],
    github: `${GH}/hospital_management`,
    demo: '',
  },
  {
    title: 'Revente de tickets CAN 2025',
    category: 'web',
    image: '/projects/tickets-can2025.png',
    description:
      "Plateforme de revente de billets pour la Coupe d'Afrique des Nations 2025, avec front-end et back-end séparés.",
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    github: `${GH}/revevdre_ticket`,
    demo: '',
  },
  {
    title: 'CHU El Jadida – Java EE',
    category: 'web',
    image: '/projects/chu-jee.png',
    description:
      'Gestion d\'un centre hospitalier universitaire en Java EE, structurée avec 4 design patterns : Singleton, Factory Method, Composite et Mediator.',
    tech: ['Java EE', 'JDBC', 'Servlets', 'Design Patterns', 'UML'],
    github: `${GH}/University-Hospital-Center-app-with-JEE`,
    demo: '',
  },
  {
    title: 'Convertisseur PDF',
    category: 'web',
    image: '/projects/pdf-convertisseur.png',
    description:
      'Convertit un PDF en Word, PowerPoint ou texte directement dans le navigateur, sans envoyer le fichier sur un serveur.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: `${GH}/PDF_convertiseur-`,
    demo: '',
  },
]

export const GITHUB_PROFILE = GH
