import { useState } from 'react'
import { Opening } from '../components/blocks/Opening'
import { TextSection } from '../components/blocks/TextSection'
import { Values } from '../components/blocks/Values'
import { Box } from '../components/ui/Box'
import { Button } from '../components/ui/Button'
import { Upload } from '../components/ui/Icons'
import { SectionHead } from '../components/ui/SectionHead'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { careers } from '../data/pages/careers'
import { group } from '../data/pages/group'
import { scrollToTarget } from '../lib/smoothScroll'
import { isEmail, isPhone, isWebAddress, submitForm } from '../lib/submit'

const OPEN = 'Open application'

/** Careers: Opening / Culture (and values) / Open roles or empty state / Application. */
export default function Careers() {
  const { opening, culture, roles, apply } = careers
  const [role, setRole] = useState(OPEN)
  const hasRoles = roles.items.length > 0

  const pickRole = (t) => {
    setRole(t)
    scrollToTarget(document.getElementById('apply'))
  }

  return (
    <>
      <Seo />
      <Opening
        identity={opening.identity}
        headline={opening.headline}
        intro={opening.intro}
        background={assets.careers.background.src}
        actions={[
          ...(hasRoles ? [{ label: 'See open roles', href: '#roles' }] : []),
          { label: 'Send an open application', href: '#apply', ghost: hasRoles },
        ]}
      />

      <TextSection id="culture" {...culture} image={assets.careers.crew} />
      <Values {...group.values} />

      {/* Roles, or the empty state */}
      <section id="roles" className="sec" aria-labelledby="roles-title">
        <div className="wrap">
          {hasRoles ? (
            <>
              <SectionHead id="roles-title" tag={roles.tag} title={roles.title} tagClass="" />
              <ul className="flex flex-col gap-4">
                {roles.items.map((r) => (
                  <li key={r.t}>
                    <Box
                      onClick={() => pickRole(r.t)}
                      go
                      className="rv w-full gap-6! md:flex-row! md:items-center md:justify-between md:pr-28!"
                      aria-label={`Apply for this role: ${r.t}`}
                    >
                      <div className="max-w-[640px]">
                        <p className="tag red">{r.team}</p>
                        <h3 className="mt-2">{r.t}</h3>
                        <p className="muted mt-2">{r.d}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[r.loc, r.type].filter(Boolean).map((x) => (
                          <span key={x} className="tag rounded-full border border-ivory/15 px-3 py-1.5">
                            {x}
                          </span>
                        ))}
                      </div>
                    </Box>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="rv max-w-[675px]">
              <h2 id="roles-title" className="tag red">
                {roles.empty.tag}
              </h2>
              <p className="lead mt-4">{roles.empty.text}</p>
            </div>
          )}
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="sec pt-0!" aria-labelledby="apply-title">
        <div className="wrap">
          <div className="ivy on-light rv rounded-[22px] bg-ivory p-[clamp(24px,4vw,56px)] text-ink">
            <SectionHead id="apply-title" tag={apply.tag} title={apply.title} />
            <ApplicationForm role={role} setRole={setRole} roleOptions={[...roles.items.map((r) => r.t), OPEN]} />
          </div>
        </div>
      </section>
    </>
  )
}

const MAX_CV = 5 * 1024 * 1024
const CV_TYPES = /\.(pdf|docx?)$/i

function ApplicationForm({ role, setRole, roleOptions }) {
  const [cv, setCv] = useState(null)
  const [error, setError] = useState(null) // [field, message]
  const [status, setStatus] = useState('idle')
  const [sentAs, setSentAs] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const phone = String(data.get('phone') || '')
    const portfolio = String(data.get('portfolio') || '')
    const linkedin = String(data.get('linkedin') || '')
    const why = String(data.get('why') || '').trim()

    let problem = null
    if (!name) problem = ['name', 'Please add your name.']
    else if (!isEmail(email)) problem = ['email', 'Please add a valid email address.']
    else if (!isPhone(phone)) problem = ['phone', 'Please add a valid phone number.']
    else if (!cv) problem = ['cv', 'Please attach your CV.']
    else if (!isWebAddress(portfolio)) problem = ['portfolio', 'Please add a link to your portfolio.']
    else if (!isWebAddress(linkedin)) problem = ['linkedin', 'Please add a link to your LinkedIn profile.']
    else if (!why) problem = ['why', 'Please tell us what part of the work was yours.']
    setError(problem)
    if (problem) {
      form.elements[problem[0]]?.focus()
      return
    }

    setStatus('sending')
    try {
      await submitForm('application', data)
      setSentAs({ name: name.split(' ')[0], role })
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="fade flex flex-col gap-4">
        <p className="pal acc red">Thank you, {sentAs.name}.</p>
        <p className="lead">We've received your application{sentAs.role === OPEN ? '' : ` for ${sentAs.role}`}.</p>
        <Button
          ghost
          arrow={false}
          className="self-start"
          onClick={() => {
            setCv(null)
            setStatus('idle')
          }}
        >
          Submit another application
        </Button>
      </div>
    )
  }

  const invalid = (k) => (error?.[0] === k ? true : undefined)

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="fld">
        <label htmlFor="a-name">Full name</label>
        <input id="a-name" name="name" autoComplete="name" required aria-invalid={invalid('name')} />
      </div>
      <div className="fld">
        <label htmlFor="a-email">Email</label>
        <input id="a-email" name="email" type="email" autoComplete="email" required aria-invalid={invalid('email')} />
      </div>
      <div className="fld">
        <label htmlFor="a-phone">Phone</label>
        <input id="a-phone" name="phone" type="tel" autoComplete="tel" required aria-invalid={invalid('phone')} />
      </div>
      <div className="fld">
        <label htmlFor="a-role">Role</label>
        <select id="a-role" name="role" required value={role} onChange={(e) => setRole(e.target.value)}>
          {roleOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="fld full">
        <span className="label">
          Upload CV <span className="opt">(PDF or Word, up to 5 MB)</span>
        </span>
        <label className="drop" aria-invalid={invalid('cv')}>
          <Upload size={22} />
          <span>
            <strong className="block">{cv ? cv.name : 'Upload your CV'}</strong>
            <span className="text-[15px] opacity-70">Click to choose a file</span>
          </span>
          <input
            name="cv"
            type="file"
            required
            accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null
              if (f && (!CV_TYPES.test(f.name) || f.size > MAX_CV)) {
                e.target.value = ''
                setCv(null)
                setError(['cv', 'Please choose a PDF or Word file under 5 MB.'])
                return
              }
              setCv(f)
              if (error?.[0] === 'cv') setError(null)
            }}
          />
        </label>
      </div>
      <div className="fld">
        <label htmlFor="a-portfolio">Portfolio link</label>
        <input id="a-portfolio" name="portfolio" type="url" placeholder="https://" required aria-invalid={invalid('portfolio')} />
      </div>
      <div className="fld">
        <label htmlFor="a-linkedin">LinkedIn profile</label>
        <input id="a-linkedin" name="linkedin" type="url" placeholder="https://" required aria-invalid={invalid('linkedin')} />
      </div>
      <div className="fld full">
        <label htmlFor="a-why">What part of the work was yours?</label>
        <textarea id="a-why" name="why" required aria-invalid={invalid('why')} />
      </div>
      <div className="fld full flex-row! flex-wrap items-center justify-between gap-4">
        <p className="err" role="alert">
          {error?.[1]}
          {status === 'failed' && "We couldn't send your application. Check the file size and try again."}
        </p>
        <Button type="submit" disabled={status === 'sending'} className="min-h-[58px]! px-8!">
          {status === 'sending' ? 'Sending…' : 'Send application'}
        </Button>
      </div>
    </form>
  )
}
