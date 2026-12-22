import { useRef, useState, type FormEvent } from 'react'
import { SHOW_DESIGN_LABEL, SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { useReveal } from '../motion/useReveal'

export function Enquiry() {
  const [notice, setNotice] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const contactRef = useRef<HTMLInputElement>(null)

  const footerRef = useReveal<HTMLElement>((root, self) => {
    const eyebrow = root.querySelector('.close .en')
    const lines = self.selector ? (self.selector('.close h2 .line__in') as HTMLElement[]) : []
    const lede = root.querySelector('.close p.lede')
    const whereRows = self.selector ? (self.selector('.where > div') as HTMLElement[]) : []
    const formFields = self.selector
      ? (self.selector('form .f, form button, form .privacy') as HTMLElement[])
      : []
    const legal = root.querySelector('.legal')

    // M19: contact rows and form fields
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top 78%',
        once: true,
        invalidateOnRefresh: true,
      },
    })
    if (eyebrow) {
      tl.from(eyebrow, { opacity: 0, y: 8, duration: 0.45, ease: 'power2.out' }, 0)
    }
    if (lines.length) {
      tl.from(lines, { yPercent: 100, duration: 0.85, ease: 'power3.out', stagger: 0.07 }, 0.06)
    }
    if (lede) {
      tl.from(lede, { opacity: 0, y: 10, duration: 0.55, ease: 'power2.out' }, 0.14)
    }
    if (whereRows.length) {
      tl.from(
        whereRows,
        { opacity: 0, x: -8, duration: 0.5, ease: 'power2.out', stagger: 0.06 },
        0.16,
      )
    }
    if (formFields.length) {
      tl.from(
        formFields,
        { opacity: 0, y: 8, duration: 0.45, ease: 'power2.out', stagger: 0.05 },
        0.18,
      )
    }

    // M20: legal row
    if (legal) {
      gsap.from(legal, {
        opacity: 0,
        duration: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top 60%',
          once: true,
          invalidateOnRefresh: true,
        },
      })
    }
  })

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const name = nameRef.current?.value.trim() ?? ''
    const contact = contactRef.current?.value.trim() ?? ''
    if (!name) {
      setNotice('Please enter a parent’s name.')
      nameRef.current?.focus()
      return
    }
    if (!contact) {
      setNotice('Please enter a phone number or email address.')
      contactRef.current?.focus()
      return
    }
    // OPEN-7: form endpoint is not confirmed yet; do not claim the enquiry was sent.
    setNotice(
      `Online form delivery is not yet connected. Please call ${SITE.contact.phoneDisplay} or email ${SITE.contact.email}.`,
    )
  }

  return (
    <footer className="close" id="enquire" ref={footerRef}>
      <div className="shell">
        <div className="close__in">
          <div>
            <span className="en">{SITE.enquiry.eyebrow}</span>
            <h2 data-split="">{SITE.enquiry.heading}</h2>
            <p className="lede">{SITE.enquiry.lede}</p>
            <div className="where">
              <div>
                <b>{SITE.enquiry.labels.campus}</b>
                <address>
                  {SITE.contact.addressLine1}
                  <br />
                  {SITE.contact.addressLine2}
                </address>
              </div>
              <div>
                <b>{SITE.enquiry.labels.contact}</b>
                {/* OPEN-4 / OPEN-5: confirm phone number and mailbox before launch */}
                <address>
                  <a href={SITE.contact.phoneHref}>{SITE.contact.phoneDisplay}</a>
                  <br />
                  <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
                </address>
              </div>
              <div>
                <b>{SITE.enquiry.labels.classes}</b>
                <address>{SITE.contact.hours}</address>
              </div>
            </div>
          </div>
          <div>
            {/* OPEN-7: every field keeps a permanent visible label, not placeholder text.
                Form is intentionally unwired (action="#") until the centre's endpoint is confirmed. */}
            <form action="#" method="post" onSubmit={handleSubmit} noValidate>
              <div className="f">
                <label htmlFor="f-name">{SITE.enquiry.labels.name}</label>
                <input
                  id="f-name"
                  ref={nameRef}
                  name="name"
                  type="text"
                  autoComplete="name"
                />
              </div>
              <div className="f">
                <label htmlFor="f-phone">{SITE.enquiry.labels.phone}</label>
                <input
                  id="f-phone"
                  ref={contactRef}
                  name="contact"
                  type="text"
                  autoComplete="tel"
                />
              </div>
              <div className="f f--full">
                <label htmlFor="f-level">{SITE.enquiry.labels.level}</label>
                <select id="f-level" name="level" defaultValue={SITE.enquiry.levels[0]}>
                  {SITE.enquiry.levels.map((level) => (
                    <option key={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div className="f f--full">
                <label htmlFor="f-msg">{SITE.enquiry.labels.message}</label>
                <textarea id="f-msg" name="message" rows={3} />
              </div>
              {notice && (
                <p className="form__error" role="alert">
                  {notice}
                </p>
              )}
              <button type="submit">{SITE.enquiry.labels.submit}</button>
              {/* TODO: Replace PRIVACY_NOTE_PLACEHOLDER and publish /privacy-policy before launch */}
              <p className="privacy">
                {SITE.enquiry.privacy}{' '}
                <a href={SITE.enquiry.privacyPolicyUrl}>Privacy policy</a>{' '}
                <span>(TODO: confirm wording &amp; page)</span>
              </p>
            </form>
          </div>
        </div>
        <div className="legal">
          <span>{SITE.enquiry.legalLeft}</span>
          {SHOW_DESIGN_LABEL && <span>{SITE.enquiry.legalRight}</span>}
        </div>
      </div>
    </footer>
  )
}
