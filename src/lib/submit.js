import { contact, whatsappGreeting } from '../data/site'

/**
 * Form submission.
 *
 * By default every form is emailed to contact.email (info@illumination.ae) through FormSubmit
 * (https://formsubmit.co). The very first submission sends an activation email to that inbox:
 * click "Activate Form" once and every later submission arrives as a normal email.
 *
 * To send somewhere else instead, set these in a .env file to any service that accepts a POST:
 *   VITE_ENQUIRY_ENDPOINT      JSON body
 *   VITE_APPLICATION_ENDPOINT  multipart body (includes the CV file)
 */
const FORMSUBMIT = `https://formsubmit.co/ajax/${contact.email}`

const ENDPOINTS = {
  enquiry: import.meta.env.VITE_ENQUIRY_ENDPOINT || FORMSUBMIT,
  application: import.meta.env.VITE_APPLICATION_ENDPOINT || FORMSUBMIT,
}

const SUBJECTS = {
  enquiry: 'New website enquiry',
  application: 'New job application',
}

export async function submitForm(kind, data) {
  const endpoint = ENDPOINTS[kind]
  const isMultipart = data instanceof FormData

  // FormSubmit options: subject line, readable table layout, no captcha page, reply goes to the sender
  if (endpoint === FORMSUBMIT) {
    const name = isMultipart ? data.get('name') : data.name
    const email = isMultipart ? data.get('email') : data.email
    const team = isMultipart ? data.get('role') : data.service
    const extra = { _subject: `${SUBJECTS[kind]}${team ? ` (${team})` : ''}${name ? ` from ${name}` : ''}`, _template: 'table', _captcha: 'false', _replyto: email || '' }
    if (isMultipart) Object.entries(extra).forEach(([k, v]) => data.set(k, v))
    else data = { ...data, ...extra }
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: isMultipart ? { Accept: 'application/json' } : { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: isMultipart ? data : JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`${kind} failed with status ${res.status}`)
  const json = await res.json().catch(() => null)
  if (json && (json.success === false || json.success === 'false')) throw new Error(json.message || `${kind} failed`)
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

/** At least 7 digits; spaces, brackets, dashes and a leading + are fine. */
export const isPhone = (v) => /^\+?[\d\s().-]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7

/** Web address, with or without https:// */
export const isWebAddress = (v) => /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v.trim())

/** wa.me link with the site's one greeting, plus any extra lines. */
export function whatsappLink(number, lines = []) {
  const text = [whatsappGreeting, ...lines].filter(Boolean).join('\n')
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
