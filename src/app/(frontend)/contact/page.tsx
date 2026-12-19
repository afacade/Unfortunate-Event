import { ContactForm } from '@/components/ContactForm'
import { getSite } from '@/lib/site'

export const metadata = { title: 'Contact' }

export default async function ContactPage() {
  const s = await getSite()
  return (
    <main className="page">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <h1 className="page-title">CONTACT US</h1>
        <p>
          Need any help?
          <br />
          we&apos;re here for you.
        </p>
        <p>
          <strong>MAIL</strong>
          <br />
          <a className="contact-mail" href={'mailto:' + s.email}>
            {s.email}
          </a>
        </p>
        <ContactForm email={s.email} />
      </div>
    </main>
  )
}
