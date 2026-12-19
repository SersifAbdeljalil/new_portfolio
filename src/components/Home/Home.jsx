import { useEffect, useState } from 'react'
import photo from '../../assets/me.jpeg'
import './Home.css'

const ROLES = ['Développeur Full-Stack', 'Ingénieur IA & Data', 'Développeur IoT']

const STATS = [
  { value: '2', label: 'Expériences chez OCP' },
  { value: '+15%', label: "Efficacité de production (ML)" },
  { value: '10+ Go', label: 'Données industrielles analysées' },
]

// Effet machine à écrire : écrit puis efface chaque rôle
function useTypewriter(words, typeSpeed = 90, deleteSpeed = 45, pause = 1600) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex]
    let delay = deleting ? deleteSpeed : typeSpeed
    if (!deleting && text === word) delay = pause

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause])

  return text
}

function Home() {
  const role = useTypewriter(ROLES)

  return (
    <section id="home" className="home">
      <div className="home__inner container">
        <div className="home__content">
          <p className="home__hello">Bonjour, je suis</p>
          <h1 className="home__name">
            Sersif <span>Abdeljalil</span>
          </h1>
          <p className="home__role" aria-label={ROLES.join(', ')}>
            <span aria-hidden="true">{role}</span>
            <span className="home__cursor" aria-hidden="true">|</span>
          </p>
          <p className="home__pitch">
            Ingénieur en informatique basé à El Jadida. Je conçois des applications web
            et mobiles, des systèmes IoT industriels et des solutions d'IA, du modèle
            de Machine Learning jusqu'au pipeline RAG.
          </p>

          <div className="home__actions">
            <a href="#projects" className="btn btn-primary">Voir mes projets</a>
            <a href="/CV_Sersif_Abdeljalil.pdf" className="btn btn-outline" download>
              Télécharger CV
            </a>
          </div>

          <div className="home__socials">
            <a
              href="https://github.com/SersifAbdeljalil"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>
            <a href="mailto:abdosarsif28@gmail.com" aria-label="Email">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.4V17h16V7.4l-8 5.3-8-5.3ZM5.2 7 12 11.5 18.8 7H5.2Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="home__visual">
          <div className="home__photo-frame">
            <img
              src={photo}
              alt="Portrait de Sersif Abdeljalil"
              className="home__photo"
              width="832"
              height="1049"
            />
          </div>
          <span className="home__badge">Disponible immédiatement</span>
        </div>
      </div>

      <ul className="home__stats container">
        {STATS.map(({ value, label }) => (
          <li key={label} className="home__stat">
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Home
