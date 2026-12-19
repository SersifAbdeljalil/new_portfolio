import './Footer.css'

const LINKS = [
  { id: 'about', label: 'À propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            SA<span>.</span>
          </a>
          <p>Ingénieur Logiciel · Full-Stack · IA & IoT</p>
        </div>

        <nav aria-label="Liens du pied de page">
          <ul className="footer__links">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__socials">
          <a href="https://github.com/SersifAbdeljalil" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:abdosarsif28@gmail.com">Email</a>
          <a href="/CV_Sersif_Abdeljalil.pdf" download>
            CV
          </a>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {new Date().getFullYear()} Sersif Abdeljalil. Tous droits réservés.</p>
        <a href="#home" className="footer__top" aria-label="Retour en haut de la page">
          ↑ Haut de page
        </a>
      </div>
    </footer>
  )
}

export default Footer
