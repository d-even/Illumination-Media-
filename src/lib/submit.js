/**
 * Form submission.
 *
 * Set these in a .env file to any service that accepts a POST
 * (Formspree, Getform, a serverless function, a CRM webhook):
 *   VITE_ENQUIRY_ENDPOINT      JSON body
 *   VITE_APPLICATION_ENDPOINT  multipart body (includes the CV file)
 * Without an endpoint the form runs in demo mode: it validates, waits, and shows success.
 */
const ENDPOINTS = {
  enquiry: import.meta.env.VITE_ENQUIRY_ENDPOINT,
  application: import.meta.env.VITE_APPLICATION_ENDPOINT,
}

export async function submitForm(kind, data) {
  const endpoint = ENDPOINTS[kind]
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 800))
    if (import.meta.env.DEV) console.info(`[${kind}] demo mode, not sent`, data)
    return
  }

  const isMultipart = data instanceof FormData
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: isMultipart ? { Accept: 'application/json' } : { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: isMultipart ? data : JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`${kind} failed with status ${res.status}`)
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

/** At least 7 digits; spaces, brackets, dashes and a leading + are fine. */
export const isPhone = (v) => /^\+?[\d\s().-]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7

/** Web address, with or without https:// */
export const isWebAddress = (v) => /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v.trim())

/** wa.me link with a pre-filled message. */
export function whatsappLink(number, lines = []) {
  const text = ["Hi Illumination Media, I'd like to talk about a project.", ...lines].filter(Boolean).join('\n')
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
