import './About.css'

const INFOS = [
  { label: 'Localisation', value: 'El Jadida, Maroc' },
  { label: 'Langues', value: 'Arabe (natif), Français (B2), Anglais (B1)' },
  { label: 'Disponibilité', value: 'Immédiate' },
  { label: 'Certifications', value: "AWS Cloud Foundations, Introduction à l'IA" },
]

// Parcours du plus récent au plus ancien
const TIMELINE = [
  {
    type: 'Expérience',
    period: '2026 · 4 mois',
    title: 'Développeur Mobile / IoT Industriel',
    place: 'OCP / KOFERT (JFC3 – Jorf Lasfar)',
    text: "Application React Native qui digitalise la consignation électrique (LOTO) avec scan NFC, API Node.js/MySQL, PDF automatiques et notifications push.",
  },
  {
    type: 'Expérience',
    period: '2025 · 2 mois',
    title: 'Data Scientist / Ingénieur Procédés',
    place: 'OCP / KOFERT (Groupe OCP)',
    text: "Modèles XGBoost pour optimiser la production (+15 % d'efficacité) sur plus de 10 Go de données industrielles.",
  },
  {
    type: 'Formation',
    period: '2024 – 2026',
    title: 'Master Ingénierie Informatique et Analyse de Données',
    place: 'Université Chouaib Doukkali, El Jadida',
    text: 'Machine Learning, Deep Learning, Big Data, Génie Logiciel.',
  },
  {
    type: 'Formation',
    period: '2020 – 2024',
    title: 'Licence Mathématiques et Informatique',
    place: 'Université Chouaib Doukkali, El Jadida',
    text: 'Algorithmique, structures de données, statistiques, recherche opérationnelle, POO, bases de données.',
  },
]

function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">
          À <span>propos</span>
        </h2>

        <div className="about__grid">
          <div className="about__intro">
            <h3 className="about__lead">
              Du code à l'usine : je construis des solutions qui servent sur le terrain.
            </h3>
            <p>
              Ingénieur en informatique, je travaille à la croisée du développement
              Full-Stack, de l'Intelligence Artificielle et de l'IoT. Chez OCP, j'ai
              remplacé des procédures papier par une application mobile NFC et optimisé
              une production industrielle grâce au Machine Learning.
            </p>
            <p>
              J'aime aussi automatiser : pipelines RAG, workflows n8n, LLM en local avec
              Ollama. Mon objectif est de concevoir des outils utiles, fiables et simples
              à utiliser.
            </p>

            <dl className="about__infos">
              {INFOS.map(({ label, value }) => (
                <div key={label} className="about__info">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="about__timeline">
            {TIMELINE.map((item) => (
              <li key={item.title} className="about__step">
                <span
                  className={`about__tag ${
                    item.type === 'Formation' ? 'about__tag--edu' : ''
                  }`}
                >
                  {item.type}
                </span>
                <span className="about__period">{item.period}</span>
                <h4 className="about__step-title">{item.title}</h4>
                <p className="about__place">{item.place}</p>
                <p className="about__text">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default About
