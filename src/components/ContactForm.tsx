'use client'
import type { FormEvent } from 'react'

/** Opens the visitor's email app with the message filled in (same as the static site). */
export function ContactForm({ email }: { email: string }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const v = (n: string) => (f.elements.namedItem(n) as HTMLInputElement).value
    location.href =
      'mailto:' + email + '?subject=' + encodeURIComponent('Message from ' + v('name')) +
      '&body=' + encodeURIComponent(v('message') + '\n\n— ' + v('name') + ' (' + v('email') + ')')
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <input name="name" placeholder="Name" required aria-label="Name" />
      <input name="email" type="email" placeholder="Email" required aria-label="Email" />
      <textarea name="message" placeholder="Message" required aria-label="Message" />
      <button type="submit">Submit</button>
    </form>
  )
}
