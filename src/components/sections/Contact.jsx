import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react'
import * as Icons from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { profile, socials } from '../../data/content'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [errors, setErrors] = useState({})

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email'
    if (!form.message.trim()) next.message = 'Please enter a message'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')

    // No backend here: open the user's mail client with the message
    // prefilled. Swap this for a fetch() to your API / Formspree / Resend.
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    const subject = encodeURIComponent(form.subject || 'Portfolio contact')

    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      setForm(initialForm)
      setTimeout(() => setStatus('idle'), 4000)
    }, 700)
  }

  const inputBase =
    'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30 placeholder:text-muted/60'

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something"
          subtitle="Have a project in mind or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            <a
              href={`mailto:${profile.email}`}
              className="gradient-border flex items-center gap-4 rounded-2xl glass p-5 transition hover:shadow-glow"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-muted">Email</div>
                <div className="font-medium">{profile.email}</div>
              </div>
            </a>

            <div className="gradient-border flex items-center gap-4 rounded-2xl glass p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-muted">Location</div>
                <div className="font-medium">{profile.location}</div>
              </div>
            </div>

            <div className="rounded-2xl glass p-5">
              <div className="mb-3 text-sm text-muted">Find me online</div>
              <div className="flex gap-3">
                {socials.map((s) => {
                  const Icon = Icons[s.icon] ?? Icons.Link
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 transition hover:-translate-y-1 hover:text-accent hover:shadow-glow"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="gradient-border rounded-2xl glass p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className={inputBase}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  className={inputBase}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
                className={inputBase}
              />
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className={`${inputBase} resize-none`}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3.5 font-semibold text-bg shadow-glow transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' && (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                </>
              )}
              {status === 'sent' && (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Message ready!
                </>
              )}
              {status === 'idle' && (
                <>
                  <Send className="h-4 w-4" /> Send Message
                </>
              )}
            </button>

            {status === 'sent' && (
              <p className="mt-3 text-sm text-emerald-400">
                Your email client should have opened. If not, email me directly at{' '}
                {profile.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
