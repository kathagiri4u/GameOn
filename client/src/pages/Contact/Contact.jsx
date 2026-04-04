import { useState } from 'react'
import { CONTACT, HOURS } from '../../data/site/siteContent'
import styles from './Contact.module.css'

function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}
    if (!fields.name.trim())    errs.name    = 'Name is required.'
    if (!fields.email.trim())   errs.email   = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(fields.email)) errs.email = 'Enter a valid email address.'
    if (!fields.message.trim()) errs.message = 'Message is required.'
    return errs
  }

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={styles.thankYou} role="status">
        <p>Thank you for reaching out! We&apos;ll be in touch soon.</p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formField}>
        <label htmlFor="name" className={styles.label}>Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={fields.name}
          onChange={handleChange}
          className={styles.input}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && <p id="name-error" className={styles.fieldError}>{errors.name}</p>}
      </div>
      <div className={styles.formField}>
        <label htmlFor="email" className={styles.label}>Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={fields.email}
          onChange={handleChange}
          className={styles.input}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && <p id="email-error" className={styles.fieldError}>{errors.email}</p>}
      </div>
      <div className={styles.formField}>
        <label htmlFor="message" className={styles.label}>Message</label>
        <textarea
          id="message"
          name="message"
          value={fields.message}
          onChange={handleChange}
          className={styles.textarea}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <p id="message-error" className={styles.fieldError}>{errors.message}</p>}
      </div>
      <button type="submit" className={styles.submitBtn}>Send Message</button>
    </form>
  )
}

export default function Contact() {
  return (
    <main className={styles.page}>
      <h1 className={styles.pageHeading}>Contact Us</h1>

      <div className={styles.grid}>
        {/* Left: contact info + hours */}
        <div className={styles.infoColumn}>
          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>Address</p>
            <a
              href={CONTACT.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.infoValue}
            >
              {CONTACT.address.full}
            </a>
          </div>

          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>Phone</p>
            <a href={CONTACT.phone.tel} className={styles.infoValue}>
              {CONTACT.phone.display}
            </a>
          </div>

          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>Email</p>
            <a href={`mailto:${CONTACT.email}`} className={styles.infoValue}>
              {CONTACT.email}
            </a>
          </div>

          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>Hours</p>
            <table className={styles.hoursTable}>
              <tbody>
                {HOURS.map(({ day, open, close, closed }) => (
                  <tr key={day}>
                    <td className={styles.hoursDay}>{day}</td>
                    <td className={closed ? styles.hoursClosed : styles.hoursTime}>
                      {closed ? 'Closed' : `${open} – ${close}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: map + contact form */}
        <div className={styles.rightColumn}>
          <div className={styles.mapWrap}>
            <iframe
              title="GameOn Bar & Grill location map"
              src="https://maps.google.com/maps?q=15609+Ronald+W+Reagan+Blvd+A-100+Leander+TX+78641&output=embed"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className={styles.formSection}>
            <h2 className={styles.formHeading}>Send Us a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  )
}
