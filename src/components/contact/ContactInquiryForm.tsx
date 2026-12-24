'use client'

import { useRef, useState } from 'react'
import { apiClient } from '@/client/api-client'
import { Icon } from '@/components/ui/Icon'
import { validateContactFields } from '@/shared/schemas/contact.schema'
import type { Locale } from '@/shared/types'

interface ContactInquiryFormProps {
  locale: Locale
  heading: string
  sub: string
  defaultSubject?: string
  labels: {
    readonly name: string
    readonly namePlaceholder: string
    readonly phone: string
    readonly phonePlaceholder: string
    readonly email: string
    readonly emailPlaceholder: string
    readonly company: string
    readonly companyPlaceholder: string
    readonly subject: string
    readonly subjectOptions: readonly string[]
    readonly message: string
    readonly messagePlaceholder: string
    readonly honeypotLabel: string
    readonly submit: string
    readonly submitting: string
    readonly successTitle: string
    readonly successText: string
    readonly sendAnother: string
    readonly validationBanner: string
    readonly errorGeneric: string
  }
}

export function ContactInquiryForm({
  locale,
  heading,
  sub,
  defaultSubject,
  labels,
}: ContactInquiryFormProps) {
  const initialSubject = defaultSubject || labels.subjectOptions[0] || ''
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [subject, setSubject] = useState(initialSubject)
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [bannerError, setBannerError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const revalidateField = (
    field: 'name' | 'phone' | 'email' | 'message',
    overrides: Partial<{ name: string; phone: string; email: string; message: string }>,
  ) => {
    if (!fieldErrors[field]) return
    const nextErrors = validateContactFields({
      locale,
      website,
      name: overrides.name ?? name,
      phone: overrides.phone ?? phone,
      email: overrides.email ?? email,
      company,
      subject,
      message: overrides.message ?? message,
    })
    setFieldErrors((prev) => {
      const updated = { ...prev }
      if (nextErrors[field]) updated[field] = nextErrors[field]
      else delete updated[field]
      return updated
    })
  }

  const focusFirstInvalid = (errors: Record<string, string>) => {
    if (errors.name) nameRef.current?.focus()
    else if (errors.phone) phoneRef.current?.focus()
    else if (errors.email) emailRef.current?.focus()
    else if (errors.message) messageRef.current?.focus()
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBannerError('')

    const payload = {
      locale,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      company: company.trim(),
      subject,
      message: message.trim(),
      website,
    }

    const clientErrors = validateContactFields(payload)
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors)
      setBannerError(labels.validationBanner)
      focusFirstInvalid(clientErrors)
      return
    }

    setSubmitting(true)
    const response = await apiClient.submitContact(payload)
    setSubmitting(false)

    if (!response.ok) {
      if (response.fieldErrors) {
        setFieldErrors(response.fieldErrors)
        focusFirstInvalid(response.fieldErrors)
      }
      setBannerError(response.message || labels.errorGeneric)
      return
    }

    setFieldErrors({})
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col justify-center border border-hairline bg-surface p-8 sm:p-10"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center border border-success-border bg-success-soft text-success">
          <Icon name="check" className="h-6 w-6" />
        </div>
        <h3 className="font-display mt-5 text-2xl font-bold text-ink">{labels.successTitle}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{labels.successText}</p>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              setName('')
              setPhone('')
              setEmail('')
              setCompany('')
              setMessage('')
              setBannerError('')
            }}
            className="inline-flex min-h-11 items-center gap-2 border border-ink bg-obsidian px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-on-dark uppercase transition hover:bg-vermilion hover:border-vermilion cursor-pointer"
          >
            {labels.sendAnother}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-hairline bg-surface p-5 sm:p-7"
    >
      <h3 className="font-display text-2xl font-bold text-ink">{heading}</h3>
      <p className="mt-2 text-sm text-ink-secondary">{sub}</p>

      {bannerError && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-5 border-l-4 border-vermilion bg-vermilion-soft px-4 py-3 text-sm font-medium text-vermilion-hover"
        >
          {bannerError}
        </div>
      )}

      {/* Hidden Honeypot Anti-Bot Field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">{labels.honeypotLabel}</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-ink uppercase tracking-wider">
            {labels.name}
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={labels.namePlaceholder}
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              revalidateField('name', { name: e.target.value })
            }}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            className="field-input mt-2 min-h-11"
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-vermilion">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-ink uppercase tracking-wider">
            {labels.phone}
          </label>
          <input
            ref={phoneRef}
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder={labels.phonePlaceholder}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              revalidateField('phone', { phone: e.target.value })
            }}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
            className="field-input mt-2 min-h-11"
          />
          {fieldErrors.phone && (
            <p id="contact-phone-error" className="mt-1.5 text-xs font-medium text-vermilion">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-ink uppercase tracking-wider">
            {labels.email}
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={labels.emailPlaceholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              revalidateField('email', { email: e.target.value })
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            className="field-input mt-2 min-h-11"
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-vermilion">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs font-semibold text-ink uppercase tracking-wider">
            {labels.company}
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={labels.companyPlaceholder}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="field-input mt-2 min-h-11"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className="block text-xs font-semibold text-ink uppercase tracking-wider">
          {labels.subject}
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="field-input mt-2 min-h-11"
        >
          {labels.subjectOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-xs font-semibold text-ink uppercase tracking-wider">
          {labels.message}
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder={labels.messagePlaceholder}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value)
            revalidateField('message', { message: e.target.value })
          }}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
          className="field-input mt-2"
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-vermilion">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-vermilion px-6 py-3 text-sm font-semibold text-surface transition hover:bg-vermilion-hover disabled:opacity-60 cursor-pointer"
        >
          <span>{submitting ? labels.submitting : labels.submit}</span>
          {!submitting && <Icon name="arrowRight" className="h-4 w-4" />}
        </button>
      </div>
    </form>
  )
}
