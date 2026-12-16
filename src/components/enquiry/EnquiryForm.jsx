import { useState } from 'react'
import { budgets, contact, services } from '../../data/site'
import { isEmail, isPhone, submitForm, whatsappLink } from '../../lib/submit'
import { Button } from '../ui/Button'
import { WhatsApp } from '../ui/Icons'

const empty = (prefill) => ({
  name: '',
  email: '',
  phone: '',
  company: '',
  service: prefill?.service ?? services[0],
  budget: '',
  message: prefill?.message ?? '',
})

function validate(v) {
  if (!v.name.trim()) return ['name', 'Add your name so we know who to reply to.']
  if (!isEmail(v.email)) return ['email', 'Enter an email like you@company.com.']
  if (!isPhone(v.phone)) return ['phone', 'Add a phone or WhatsApp number we can reach you on.']
  if (!v.company.trim()) return ['company', 'Add your company name.']
  if (!v.budget) return ['budget', 'Choose a budget range.']
  if (v.message.trim().length < 10) return ['message', 'Tell us a little more about the project.']
  return null
}

/** Enquiry form from the Demo's Contact page, used inside the pop-up. */
export function EnquiryForm({ prefill }) {
  const [values, setValues] = useState(() => empty(prefill))
  const [error, setError] = useState(null) // [field, message]
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }))
  const invalid = (key) => (error?.[0] === key ? true : undefined)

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
      await submitForm('enquiry', values)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    const first = values.name.trim().split(' ')[0]
    return (
      <div role="status" className="fade relative flex min-h-[300px] flex-col justify-center gap-4">
        <p className="pal acc red">Enquiry sent.</p>
        <p className="lead">
          Thank you, {first}. We'll reply within one working day. Want to move faster? Send the same details on WhatsApp.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button
            href={whatsappLink(contact.whatsappNumber, [`Name: ${values.name}`, `Service: ${values.service}`, values.message])}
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
              setValues(empty())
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
      <div className="fld">
        <label htmlFor="e-phone">Phone or WhatsApp</label>
        <input id="e-phone" name="phone" type="tel" autoComplete="tel" required value={values.phone} onChange={set('phone')} aria-invalid={invalid('phone')} />
      </div>
      <div className="fld">
        <label htmlFor="e-company">Company</label>
        <input id="e-company" name="company" autoComplete="organization" required value={values.company} onChange={set('company')} aria-invalid={invalid('company')} />
      </div>
      <div className="fld">
        <label htmlFor="e-service">Service</label>
        <select id="e-service" name="service" required value={values.service} onChange={set('service')}>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="fld">
        <label htmlFor="e-budget">Budget</label>
        <select id="e-budget" name="budget" required value={values.budget} onChange={set('budget')} aria-invalid={invalid('budget')}>
          <option value="" disabled>
            Select a budget
          </option>
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div className="fld full">
        <label htmlFor="e-message">Message</label>
        <textarea
          id="e-message"
          name="message"
          required
          placeholder="What are you planning, when, and what should people remember?"
          value={values.message}
          onChange={set('message')}
          aria-invalid={invalid('message')}
        />
      </div>
      <div className="fld full flex-row! flex-wrap items-center justify-between gap-4">
        <p className="err" role="alert">
          {error?.[1]}
          {status === 'failed' && 'Something went wrong. Please try again, or message us on WhatsApp.'}
        </p>
        <Button type="submit" disabled={status === 'sending'} className="min-h-[58px]! px-8!">
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </Button>
      </div>
    </form>
  )
}
