import { useState } from 'react'
import './Contact.css'

const EMAIL = 'abdosarsif28@gmail.com'

const INFOS = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'Téléphone', value: '+212 776 867 058', href: 'tel:+212776867058' },
  { label: 'Localisation', value: 'El Jadida, Maroc', href: '' },
  {
    label: 'GitHub',
    value: 'SersifAbdeljalil',
    href: 'https://github.com/SersifAbdeljalil',
  },
]

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // ponytail: pas de serveur, le formulaire ouvre la messagerie du visiteur (mailto).
  // Pour un envoi direct sans messagerie, brancher Formspree ou EmailJS ici.
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = form.subject || `Contact portfolio – ${form.name}`
    const body = `${form.message}\n\n${form.name}\n${form.email}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
    setForm(EMPTY_FORM)
  }

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">
          Me <span>contacter</span>
        </h2>

        <div className="contact__grid">
          <div className="contact__intro">
            <h3 className="contact__lead">Un projet, un stage ou un poste ?</h3>
            <p>
              Je suis disponible immédiatement. Écrivez-moi, je réponds rapidement.
            </p>

            <ul className="contact__infos">
              {INFOS.map(({ label, value, href }) => (
                <li key={label} className="contact__info">
                  <span className="contact__info-label">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                    >
                      {value}
                    </a>
                  ) : (
                    <span>{value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__row">
              <label className="contact__field">
                <span>Nom</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </label>
              <label className="contact__field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <label className="contact__field">
              <span>Sujet</span>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
              />
            </label>

            <label className="contact__field">
              <span>Message</span>
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>

            <button type="submit" className="btn btn-primary contact__submit">
              Envoyer le message
            </button>

            {sent && (
              <p className="contact__sent" role="status">
                Votre messagerie s'est ouverte avec le message prêt à envoyer.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
