import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { contactInfo } from '../../data/contact'
import { viewTransition } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { Section, SectionHeading } from '../layout/Section'
import { GlassCard } from '../ui/GlassCard'

function buildMailto(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Portfolio contact from ${name || 'visitor'}`)
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  )
  return `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
}

const inputClass = cn(
  'mt-2.5 w-full min-h-[48px] rounded-xl border px-4 py-3 text-base outline-none transition duration-300 sm:text-sm',
  'border-[#e4e2da] bg-[#f7f6f2] text-zinc-900 placeholder:text-zinc-500 focus:border-emerald-500 focus:bg-white focus:shadow-[0_0_0_3px_rgb(16_185_129/0.18)]',
  'dark:border-white/[0.1] dark:bg-[#0e1015] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-lime-400/60 dark:focus:shadow-[0_0_0_3px_rgb(190_242_100/0.16)]',
)

export function Contact() {
  const reduce = useReducedMotion()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorDetail, setErrorDetail] = useState('')
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* fallback: mailto link remains available */
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setErrorDetail('')

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

    if (!serviceId || !templateId || !publicKey) {
      window.location.href = buildMailto(name, email, message)
      setStatus('idle')
      return
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          user_name: name.trim(),
          user_email: email.trim(),
          from_name: name.trim(),
          from_email: email.trim(),
          reply_to: email.trim(),
          to_email: contactInfo.email,
          message: message.trim(),
        },
        publicKey,
      )
      setStatus('sent')
      setName('')
      setEmail('')
      setMessage('')
    } catch (err: unknown) {
      const msg =
        typeof err === 'object' && err !== null && 'text' in err && typeof err.text === 'string'
          ? err.text
          : err instanceof Error
            ? err.message
            : ''
      setErrorDetail(msg)
      setStatus('error')
    }
  }

  return (
    <Section id="contact" className="pb-24 sm:pb-28 md:pb-32" aria-label="Contact">
      <SectionHeading
        eyebrow="05 / Contact"
        title="Let's build something sharp"
        subtitle="Tell me about the role, timeline, and stack—I typically reply within a day."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.12fr] lg:gap-10">
        <GlassCard className="min-w-0 p-5 sm:p-8 md:p-9">
          <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-[#f4f4ef] sm:text-xl">
            Direct lines
          </h3>
          <ul className="mt-7 space-y-6 text-left text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2.5">
                <motion.a
                  href={`mailto:${contactInfo.email}`}
                  whileHover={reduce ? undefined : { x: 2 }}
                  className="inline-block break-all text-base font-medium text-emerald-700 transition-colors hover:text-emerald-900 dark:text-lime-300 dark:hover:text-white sm:text-[0.95rem]"
                >
                  {contactInfo.email}
                </motion.a>
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileTap={reduce ? undefined : { scale: 0.95 }}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition-colors',
                    copied
                      ? 'border-emerald-500/50 bg-emerald-50 text-emerald-700 dark:border-lime-400/40 dark:bg-lime-400/15 dark:text-lime-300'
                      : 'border-[#e4e2da] bg-[#f7f6f2] text-zinc-700 hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-lime-400/40',
                  )}
                  aria-label="Copy email address"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </motion.button>
              </div>
            </li>
            <li>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                Phone
              </p>
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                className="mt-2 inline-block text-base font-medium text-zinc-800 transition-colors hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white sm:text-[0.95rem]"
              >
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex flex-wrap gap-3 pt-1">
              <motion.a
                href={contactInfo.github}
                target="_blank"
                rel="noreferrer"
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#e4e2da] bg-[#f7f6f2] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-900 transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-lime-400/40"
              >
                GitHub ↗
              </motion.a>
              <motion.a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#e4e2da] bg-[#f7f6f2] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-900 transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-lime-400/40"
              >
                LinkedIn ↗
              </motion.a>
            </li>
          </ul>
          <p className="mt-9 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Open to full-time frontend roles, internships, and freelance collaborations.
          </p>
        </GlassCard>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px', amount: 0.08 }}
          transition={viewTransition(reduce, 0.58)}
          className={cn(
            'min-w-0 rounded-3xl border p-5 shadow-sm backdrop-blur-xl sm:p-8 md:p-9',
            'border-[#e4e2da] bg-white/85 dark:border-white/[0.09] dark:bg-[#13151b]/85 dark:shadow-[0_14px_48px_rgb(0_0_0/0.45)]',
          )}
        >
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
            <label className="block text-left">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                Name
              </span>
              <input
                required
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                placeholder="Your name"
                autoComplete="name"
              />
            </label>
            <label className="block text-left">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                Email
              </span>
              <input
                required
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="you@company.com"
                autoComplete="email"
              />
            </label>
          </div>
          <label className="mt-5 block text-left">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
              Message
            </span>
            <textarea
              required
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className={`${inputClass} min-h-[140px] resize-y py-3.5`}
              placeholder="Project context, role, links…"
            />
          </label>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={reduce || status === 'sending' ? undefined : { y: -2 }}
              whileTap={reduce || status === 'sending' ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-zinc-900 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-lime-300 dark:text-zinc-950 dark:hover:bg-lime-200 sm:w-auto"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </motion.button>
            <div aria-live="polite" className="min-h-[1.25rem]">
              {status === 'sent' ? (
                <span className="text-sm font-medium text-emerald-600 dark:text-lime-300">
                  Message delivered to {contactInfo.email} — thank you!
                </span>
              ) : null}
              {status === 'error' ? (
                <span className="text-sm text-amber-700 dark:text-amber-300/90">
                  Auto-send failed{errorDetail ? ` (${errorDetail})` : ''}.{' '}
                  <a
                    href={buildMailto(name, email, message)}
                    className="font-semibold underline underline-offset-2"
                  >
                    Send via email app ↗
                  </a>
                </span>
              ) : null}
            </div>
          </div>
        </motion.form>
      </div>
    </Section>
  )
}
