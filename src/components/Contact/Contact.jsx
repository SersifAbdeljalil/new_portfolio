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

// Web3Forms relaie le message vers l'email lié à cette clé.
// La clé est publique par conception : elle ne permet que d'envoyer vers ta boîte.
const FORM_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_KEY = 'ac6f2fc7-23aa-4c70-ad40-aa1f0ca48f83'

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  // 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Champ piège invisible : rempli seulement par les robots
    if (e.target.elements._honey.value) return

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // Abandon après 15 s si le service ne répond pas : affiche l'erreur
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: form.subject || `Portfolio – message de ${form.name}`,
          from_name: 'Portfolio Sersif Abdeljalil',
          name: form.name,
          email: form.email, // devient l'adresse de réponse
          message: form.message,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.message)
      setStatus('success')
      setForm(EMPTY_FORM)
    } catch {
      setStatus('error')
    }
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

            {/* Piège anti-spam, invisible pour les humains */}
            <input
              type="text"
              name="_honey"
              className="contact__honey"
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
            />

            <button
              type="submit"
              className="btn btn-primary contact__submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
            </button>

            <p className="contact__status" role="status" aria-live="polite">
              {status === 'success' && (
                <span className="contact__sent">
                  Merci ! Votre message a bien été envoyé, je vous réponds rapidement.
                </span>
              )}
              {status === 'error' && (
                <span className="contact__error">
                  L'envoi a échoué. Réessayez ou écrivez-moi directement à {EMAIL}.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
