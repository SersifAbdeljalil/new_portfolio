// Compétences du CV, groupées par catégorie.
// Pour ajouter une compétence : l'ajouter dans le tableau "items" de sa catégorie.
// "main: true" met la compétence en avant (puce pleine).
// "logo" : nom du fichier dans public/skills/ (laisser vide s'il n'y a pas de logo).

export const SKILL_CATEGORIES = [
  {
    title: 'Langages',
    items: [
      { name: 'JavaScript', logo: 'javascript.svg', main: true },
      { name: 'Python', logo: 'python.svg', main: true },
      { name: 'Java', logo: 'java.svg', main: true },
      { name: 'SQL', logo: 'sql.svg' },
      { name: 'C', logo: 'c.svg' },
      { name: 'PHP', logo: 'php.svg' },
      { name: 'HTML', logo: 'html5.svg' },
      { name: 'CSS', logo: 'css3.svg' },
    ],
  },
  {
    title: 'Front-End & Mobile',
    items: [
      { name: 'React.js', logo: 'react.svg', main: true },
      { name: 'React Native', logo: 'react.svg', main: true },
      { name: 'Expo', logo: 'expo.svg' },
      { name: 'Next.js', logo: 'nextjs.svg' },
      { name: 'Angular', logo: 'angular.svg' },
    ],
  },
  {
    title: 'Back-End',
    items: [
      { name: 'Node.js', logo: 'nodejs.svg', main: true },
      { name: 'Express.js', logo: 'express.svg', main: true },
      { name: 'API RESTful', logo: 'postman.svg' },
      { name: 'Java EE (JDBC, Servlets)', logo: 'java.svg' },
    ],
  },
  {
    title: 'IA & Data Science',
    items: [
      { name: 'Pandas', logo: 'pandas.svg', main: true },
      { name: 'Scikit-learn', logo: 'scikitlearn.svg', main: true },
      { name: 'XGBoost', logo: 'xgboost.png', main: true },
      { name: 'NumPy', logo: 'numpy.svg' },
      { name: 'TensorFlow', logo: 'tensorflow.svg' },
      { name: 'Keras', logo: 'keras.svg' },
      { name: 'PyTorch', logo: 'pytorch.svg' },
      { name: 'OpenCV', logo: 'opencv.svg' },
    ],
  },
  {
    title: 'IA générative & Automatisation',
    items: [
      { name: 'RAG', logo: '', main: true },
      { name: 'n8n', logo: 'n8n.svg', main: true },
      { name: 'LangChain', logo: 'langchain.svg' },
      { name: 'Ollama', logo: 'ollama.svg' },
      { name: 'OpenAI API', logo: 'openai.svg' },
      { name: 'Anthropic API', logo: 'anthropic.svg' },
      { name: 'Chroma', logo: 'chroma.svg' },
      { name: 'Pinecone', logo: 'pinecone.svg' },
      { name: 'Qdrant', logo: 'qdrant.svg' },
      { name: 'Embeddings', logo: '' },
    ],
  },
  {
    title: 'Bases de données',
    items: [
      { name: 'MySQL', logo: 'mysql.svg', main: true },
      { name: 'PostgreSQL', logo: 'postgresql.svg' },
      { name: 'MongoDB', logo: 'mongodb.svg' },
      { name: 'Oracle', logo: 'oracle.svg' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: [
      { name: 'Git', logo: 'git.svg', main: true },
      { name: 'Docker', logo: 'docker.svg', main: true },
      { name: 'GitHub', logo: 'github.svg' },
      { name: 'AWS', logo: 'aws.svg' },
      { name: 'Linux', logo: 'linux.svg' },
      { name: 'Kubernetes', logo: 'kubernetes.svg' },
      { name: 'Postman', logo: 'postman.svg' },
      { name: 'Jira', logo: 'jira.svg' },
      { name: 'CI/CD', logo: '' },
    ],
  },
  {
    title: 'IoT',
    items: [
      { name: 'ESP32', logo: 'esp32.svg', main: true },
      { name: 'NFC', logo: 'nfc.svg', main: true },
      { name: 'Arduino', logo: 'arduino.svg' },
      { name: 'MQTT', logo: 'mqtt.svg' },
      { name: 'Capteurs / actionneurs', logo: '' },
    ],
  },
]

export const SOFT_SKILLS = [
  'Agile / Scrum',
  'Résolution de problèmes complexes',
  'Communication technique',
  'Leadership de projet',
]
