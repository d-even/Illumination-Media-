import { useState } from 'react'
import { briefPrompts, budgets, contact, HELP, services, spendTypes } from '../../data/site'
import { isEmail, isPhone, submitForm, whatsappLink } from '../../lib/submit'
import { Button } from '../ui/Button'
import { WhatsApp } from '../ui/Icons'

const blank = { name: '', email: '', phone: '', company: '', service: '', budget: '', spend: '', message: '' }

/**
 * Starting values: what the visitor typed last time (kept in `draft`), with the team from the prefill.
 * A prefilled message only fills an empty brief; it never overwrites one.
 */
function initial(prefill, draft) {
  const v = { ...blank, ...draft }
  if (prefill?.service) v.service = prefill.service
  if (prefill?.message && !v.message.trim()) v.message = prefill.message
  return v
}

function validate(v) {
  if (!v.name.trim()) return ['name', 'Enter your name.']
  if (!isEmail(v.email)) return ['email', 'Enter a valid email address.']
  if (!v.service) return ['service', `Choose a team or select ${HELP}.`]
  if (v.message.trim().length < 10) return ['message', 'Tell us a little about your project.']
  if (v.phone.trim() && !isPhone(v.phone)) return ['phone', 'Enter a phone or WhatsApp number we can reach you on, or leave it blank.']
  return null
}

/** Shared enquiry form, used inside the pop-up. Name, email, team and brief are required. */
export function EnquiryForm({ prefill, draft, onDraft }) {
  const [values, setValues] = useState(() => initial(prefill, draft))
  const [error, setError] = useState(null) // [field, message]
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  const set = (key) => (e) => {
    const next = { ...values, [key]: e.target.value }
    setValues(next)
    onDraft?.(next)
  }
  const invalid = (key) => (error?.[0] === key ? true : undefined)
  const isMedia = values.service === 'Media'

  const submit = async (e) => {
    e.preventDefault()
    const problem = validate(values)
    setError(problem)
    if (problem) {
      e.currentTarget.elements[problem[0]]?.focus()
      return
    }
    setStatus('sending')
    try {
      const { spend, budget, ...rest } = values
      await submitForm('enquiry', { ...rest, budget: isMedia && spend && budget ? `${budget} (${spend.toLowerCase()})` : budget })
      // Success only once the form service has accepted it; the typed values stay on failure
      onDraft?.(null)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    const first = values.name.trim().split(' ')[0]
    return (
      <div role="status" className="fade relative flex min-h-[300px] flex-col justify-center gap-4">
        <p className="pal acc red">Thanks, {first}.</p>
        <p className="lead">We've received your brief and will reply by email.</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button
            href={whatsappLink(contact.whatsappNumber, [`Name: ${values.name}`, `Team: ${values.service}`, values.message])}
            target="_blank"
            rel="noreferrer"
            arrow={false}
          >
            <WhatsApp /> Send on WhatsApp
          </Button>
          <Button
            ghost
            arrow={false}
            onClick={() => {
              setValues({ ...blank, service: values.service })
              setStatus('idle')
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form className="form relative" onSubmit={submit} noValidate>
      <div className="fld">
        <label htmlFor="e-name">Your name</label>
        <input id="e-name" name="name" autoComplete="name" required value={values.name} onChange={set('name')} aria-invalid={invalid('name')} />
      </div>
      <div className="fld">
        <label htmlFor="e-email">Email</label>
        <input id="e-email" name="email" type="email" autoComplete="email" required value={values.email} onChange={set('email')} aria-invalid={invalid('email')} />
      </div>
      <div className="fld full">
        <label htmlFor="e-service">What do you need?</label>
        <select id="e-service" name="service" required value={values.service} onChange={set('service')} aria-invalid={invalid('service')}>
          <option value="" disabled>
            Choose a team
          </option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="fld full">
        <label htmlFor="e-message">Your brief</label>
        <textarea
          id="e-message"
          name="message"
          required
          placeholder={briefPrompts[values.service] ?? briefPrompts.default}
          value={values.message}
          onChange={set('message')}
          aria-invalid={invalid('message')}
        />
      </div>
      <div className="fld">
        <label htmlFor="e-company">
          Company <span className="opt">(optional)</span>
        </label>
        <input id="e-company" name="company" autoComplete="organization" value={values.company} onChange={set('company')} />
      </div>
      <div className="fld">
        <label htmlFor="e-phone">
          Phone or WhatsApp <span className="opt">(optional)</span>
        </label>
        <input id="e-phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} aria-invalid={invalid('phone')} />
      </div>
      <div className={`fld ${isMedia ? '' : 'full'}`}>
        <label htmlFor="e-budget">
          Budget in AED <span className="opt">(optional)</span>
        </label>
        <select id="e-budget" name="budget" value={values.budget} onChange={set('budget')}>
          <option value="">Select a budget</option>
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      {isMedia && (
        <div className="fld">
          <label htmlFor="e-spend">
            Monthly or one-off? <span className="opt">(optional)</span>
          </label>
          <select id="e-spend" name="spend" value={values.spend} onChange={set('spend')}>
            <option value="">Select</option>
            {spendTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      )}
      <div className="fld full flex-row! flex-wrap items-center justify-between gap-4">
        <p className="err" role="alert">
          {error?.[1]}
          {status === 'failed' && "We couldn't send your brief. Please try again or email us directly."}
        </p>
        <Button type="submit" disabled={status === 'sending'} className="min-h-[58px]! px-8!">
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </Button>
      </div>
    </form>
  )
}
