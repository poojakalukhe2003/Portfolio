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
  'border-zinc-200/90 bg-white/90 text-zinc-900 placeholder:text-zinc-500 focus:border-violet-500 focus:shadow-[0_0_0_3px_rgb(139_92_246/0.2)]',
  'dark:border-white/[0.1] dark:bg-zinc-950/55 dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-violet-400/50 dark:focus:shadow-[0_0_0_3px_rgb(139_92_246/0.2)]',
)

export function Contact() {
  const reduce = useReducedMotion()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      window.location.href = buildMailto(name, email, message)
      setStatus('idle')
      return
    }

    try {
      await emailjs.send(
        'service_u84onv4',
  'rxyd0pv',
        {
          user_name: name,
          user_email: email,
          message: message,
        },
         publicKey ,
      )
      setStatus('sent')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus('error')
      window.open(buildMailto(name, email, message), '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <Section id="contact" className="pb-24 sm:pb-28 md:pb-32" aria-label="Contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let&apos;s build something sharp"
        subtitle="Tell me about the role, timeline, and stack—I typically reply within a day."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.12fr] lg:gap-10">
        <GlassCard className="p-6 sm:p-8 md:p-9">
          <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-xl">
            Direct lines
          </h3>
          <ul className="mt-7 space-y-6 text-left text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
                Email
              </p>
              <motion.a
                href={`mailto:${contactInfo.email}`}
                whileHover={reduce ? undefined : { x: 2 }}
                className="mt-2 inline-block text-base font-medium text-violet-700 transition-colors hover:text-violet-900 dark:text-violet-200 dark:hover:text-white sm:text-[0.95rem]"
              >
                {contactInfo.email}
              </motion.a>
            </li>
            <li>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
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
                className={cn(
                  'inline-flex min-h-[44px] items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition duration-300',
                  'border-zinc-200/90 bg-white/90 text-zinc-900 hover:border-violet-300 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-violet-400/40 dark:hover:shadow-[0_0_28px_rgb(139_92_246/0.15)]',
                )}
              >
                GitHub
              </motion.a>
              <motion.a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                className={cn(
                  'inline-flex min-h-[44px] items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition duration-300',
                  'border-zinc-200/90 bg-white/90 text-zinc-900 hover:border-violet-300 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-violet-400/40 dark:hover:shadow-[0_0_28px_rgb(139_92_246/0.15)]',
                )}
              >
                LinkedIn
              </motion.a>
            </li>
          </ul>
          <p className="mt-9 text-xs leading-relaxed text-zinc-500 dark:text-zinc-600">
            EmailJS keys are optional. Without them, submit opens your mail client with a prefilled message.
          </p>
        </GlassCard>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px', amount: 0.08 }}
          transition={viewTransition(reduce, 0.58)}
          className={cn(
            'rounded-2xl border p-6 shadow-xl backdrop-blur-xl sm:p-8 md:p-9',
            'border-zinc-200/90 bg-white/75 dark:border-white/[0.08] dark:bg-white/[0.07] dark:shadow-[0_12px_48px_rgb(0_0_0/0.45)]',
            'dark:[box-shadow:0_12px_48px_rgb(0_0_0/0.45),inset_0_1px_0_0_rgb(255_255_255/0.06)]',
          )}
        >
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
            <label className="block text-left">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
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
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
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
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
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
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition enabled:hover:brightness-[1.06] disabled:cursor-not-allowed disabled:opacity-60 dark:shadow-[0_14px_44px_rgb(139_92_246/0.42)] sm:w-auto"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </motion.button>
            {status === 'sent' ? (
              <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Sent—thank you!</span>
            ) : null}
            {status === 'error' ? (
              <span className="text-sm text-amber-700 dark:text-amber-300/90">Opened mail as fallback.</span>
            ) : null}
          </div>
        </motion.form>
      </div>
    </Section>
  )
}
