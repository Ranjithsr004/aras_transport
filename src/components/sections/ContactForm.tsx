import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  Send,
} from 'lucide-react'
import { siteConfig } from '@/config/site'
import { serviceOptions } from '@/data/services'
import {
  consumePendingService,
  INQUIRY_EVENT,
} from '@/lib/inquiry'
import { cn, localIsoDate } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

type FormValues = {
  name: string
  email: string
  phone: string
  service: string
  pickup: string
  destination: string
  date: string
  message: string
  privacy: boolean
  company: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  pickup: '',
  destination: '',
  date: '',
  message: '',
  privacy: false,
  company: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phonePattern = /^[+()\d\s/-]{6,}$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Bitte geben Sie Ihren Vor- und Nachnamen an.'
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse an.'
  }
  if (values.phone.trim() && !phonePattern.test(values.phone.trim())) {
    errors.phone = 'Bitte geben Sie eine gültige Telefonnummer an.'
  }
  if (!values.service) {
    errors.service = 'Bitte wählen Sie eine Leistung aus.'
  }
  if (values.pickup.trim().length < 2) {
    errors.pickup = 'Bitte geben Sie den Abholort an.'
  }
  if (values.destination.trim().length < 2) {
    errors.destination = 'Bitte geben Sie den Zielort an.'
  }
  if (values.date && values.date < localIsoDate()) {
    errors.date = 'Der Termin darf nicht in der Vergangenheit liegen.'
  }
  if (values.message.length > 2000) {
    errors.message = 'Bitte kürzen Sie Ihre Nachricht auf maximal 2.000 Zeichen.'
  }
  if (!values.privacy) {
    errors.privacy = 'Bitte bestätigen Sie die Datenschutzerklärung.'
  }

  return errors
}

const inputBase =
  'w-full rounded-[2px] border bg-white px-4 py-3.5 text-sm text-ink placeholder:text-stone/45 transition-[border-color,box-shadow] duration-300 focus:outline-none focus:ring-2'
const inputNormal = 'border-ink/15 focus:border-gold focus:ring-gold/20'
const inputInvalid = 'border-red-500 focus:border-red-600 focus:ring-red-100'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p
      id={`${id}-error`}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-snug text-red-700"
    >
      <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formMessage, setFormMessage] = useState('')
  const [highlighted, setHighlighted] = useState(false)
  const startedAt = useRef(Date.now())
  const successHeadingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const pending = consumePendingService()
    if (!pending) return
    setValues((current) => ({ ...current, service: pending }))
    setHighlighted(true)
    const timer = window.setTimeout(() => setHighlighted(false), 2600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onSelect = (event: Event) => {
      const service = (event as CustomEvent<string>).detail
      if (!service) return
      setValues((current) => ({ ...current, service }))
      setErrors((current) => ({ ...current, service: undefined }))
      setStatus((current) =>
        current === 'error' || current === 'unconfigured' ? 'idle' : current,
      )
      setFormMessage('')
      setHighlighted(true)
      window.setTimeout(() => setHighlighted(false), 2600)
    }

    window.addEventListener(INQUIRY_EVENT, onSelect)
    return () => window.removeEventListener(INQUIRY_EVENT, onSelect)
  }, [])

  useEffect(() => {
    if (status === 'success') {
      successHeadingRef.current?.focus()
    }
  }, [status])

  const update = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'error' || status === 'unconfigured') {
      setStatus('idle')
      setFormMessage('')
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0]
      window.requestAnimationFrame(() => {
        document.getElementById(`field-${firstField}`)?.focus()
      })
      return
    }

    if (values.company.trim() || Date.now() - startedAt.current < 2500) {
      setStatus('error')
      setFormMessage(
        'Die Anfrage konnte nicht verarbeitet werden. Bitte versuchen Sie es erneut.',
      )
      return
    }

    if (!siteConfig.formEndpoint) {
      setStatus('unconfigured')
      setFormMessage(
        'Demo-Hinweis: Es ist noch kein Formular-Endpunkt konfiguriert. Ihre Angaben wurden geprüft, aber nicht versendet. Für den Live-Betrieb muss VITE_CONTACT_ENDPOINT in der .env-Datei hinterlegt werden.',
      )
      return
    }

    setStatus('submitting')
    setFormMessage('')

    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service,
          pickup: values.pickup.trim(),
          destination: values.destination.trim(),
          date: values.date,
          message: values.message.trim(),
          privacy: values.privacy,
          source: window.location.href,
        }),
      })

      if (!response.ok) {
        throw new Error(`Formular-Endpunkt antwortete mit ${response.status}`)
      }

      setStatus('success')
      setValues(initialValues)
      setErrors({})
    } catch {
      setStatus('error')
      setFormMessage(
        'Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es später erneut.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div className="relative border border-ink/10 bg-cream-2 p-7 shadow-[0_30px_80px_-35px_rgba(8,8,10,0.35)] sm:p-10">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-deep via-gold-light to-gold"
        />
        <div className="flex h-14 w-14 items-center justify-center border border-gold/50 text-gold-deep">
          <CheckCircle2 className="size-7" strokeWidth={1.4} aria-hidden="true" />
        </div>
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-6 font-display text-3xl leading-tight text-ink outline-none sm:text-4xl"
        >
          Vielen Dank für Ihre Anfrage.
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
          Ihre Angaben wurden erfolgreich übermittelt. Wir melden uns bei Ihnen,
          sobald wir Ihre Anfrage geprüft haben.
        </p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => {
            setStatus('idle')
            setFormMessage('')
            startedAt.current = Date.now()
          }}
        >
          Neue Anfrage starten
        </Button>
      </div>
    )
  }

  return (
    <div className="relative border border-ink/10 bg-cream-2 p-6 shadow-[0_30px_80px_-35px_rgba(8,8,10,0.35)] sm:p-8 lg:p-10">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-deep via-gold-light to-gold"
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-gold-deep">
            Anfrage
          </p>
          <h3 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-[2.4rem]">
            Kostenloses Angebot anfragen
          </h3>
        </div>
        <p className="shrink-0 pt-1 text-[10px] uppercase tracking-[0.12em] text-stone/70">
          * Pflichtfelder
        </p>
      </div>

      {formMessage ? (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-6 flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-[12px] leading-relaxed text-red-800"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{formMessage}</p>
        </div>
      ) : null}

      <form
        className="mt-7"
        onSubmit={handleSubmit}
        noValidate
        aria-label="Anfrageformular"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="field-name"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              Vor- und Nachname <span className="text-gold-deep">*</span>
            </label>
            <input
              id="field-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'field-name-error' : undefined}
              aria-required="true"
              placeholder="Ihr vollständiger Name"
              className={cn(inputBase, errors.name ? inputInvalid : inputNormal)}
            />
            <FieldError id="field-name" message={errors.name} />
          </div>

          <div>
            <label
              htmlFor="field-email"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              E-Mail-Adresse <span className="text-gold-deep">*</span>
            </label>
            <input
              id="field-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'field-email-error' : undefined}
              aria-required="true"
              placeholder="name@beispiel.de"
              className={cn(
                inputBase,
                errors.email ? inputInvalid : inputNormal,
              )}
            />
            <FieldError id="field-email" message={errors.email} />
          </div>

          <div>
            <label
              htmlFor="field-phone"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              Telefonnummer{' '}
              <span className="font-normal normal-case tracking-normal text-stone/60">
                (optional)
              </span>
            </label>
            <input
              id="field-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => update('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'field-phone-error' : undefined}
              placeholder="+49 …"
              className={cn(
                inputBase,
                errors.phone ? inputInvalid : inputNormal,
              )}
            />
            <FieldError id="field-phone" message={errors.phone} />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="field-service"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              Gewünschte Leistung <span className="text-gold-deep">*</span>
            </label>
            <div className="relative">
              <select
                id="field-service"
                name="service"
                value={values.service}
                onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                  update('service', event.target.value)
                }
                aria-invalid={Boolean(errors.service)}
                aria-describedby={
                  errors.service ? 'field-service-error' : undefined
                }
                aria-required="true"
                className={cn(
                  inputBase,
                  'appearance-none pr-10',
                  errors.service ? inputInvalid : inputNormal,
                  highlighted && 'ring-2 ring-gold/30',
                )}
              >
                <option value="">Bitte auswählen</option>
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-stone"
                aria-hidden="true"
              />
            </div>
            <FieldError id="field-service" message={errors.service} />
          </div>

          <div>
            <label
              htmlFor="field-pickup"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              Abholort <span className="text-gold-deep">*</span>
            </label>
            <input
              id="field-pickup"
              name="pickup"
              type="text"
              autoComplete="address-level2"
              value={values.pickup}
              onChange={(event) => update('pickup', event.target.value)}
              aria-invalid={Boolean(errors.pickup)}
              aria-describedby={
                errors.pickup ? 'field-pickup-error' : undefined
              }
              aria-required="true"
              placeholder="Straße, PLZ und Ort"
              className={cn(
                inputBase,
                errors.pickup ? inputInvalid : inputNormal,
              )}
            />
            <FieldError id="field-pickup" message={errors.pickup} />
          </div>

          <div>
            <label
              htmlFor="field-destination"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              Zielort <span className="text-gold-deep">*</span>
            </label>
            <input
              id="field-destination"
              name="destination"
              type="text"
              autoComplete="address-level2"
              value={values.destination}
              onChange={(event) => update('destination', event.target.value)}
              aria-invalid={Boolean(errors.destination)}
              aria-describedby={
                errors.destination ? 'field-destination-error' : undefined
              }
              aria-required="true"
              placeholder="Straße, PLZ und Ort"
              className={cn(
                inputBase,
                errors.destination ? inputInvalid : inputNormal,
              )}
            />
            <FieldError id="field-destination" message={errors.destination} />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="field-date"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              Gewünschter Umzugstermin{' '}
              <span className="font-normal normal-case tracking-normal text-stone/60">
                (optional)
              </span>
            </label>
            <input
              id="field-date"
              name="date"
              type="date"
              min={localIsoDate()}
              value={values.date}
              onChange={(event) => update('date', event.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={
                errors.date ? 'field-date-error' : 'field-date-hint'
              }
              className={cn(
                inputBase,
                errors.date ? inputInvalid : inputNormal,
              )}
            />
            <p id="field-date-hint" className="mt-1.5 text-[11px] text-stone/65">
              Der genaue Termin wird gemeinsam abgestimmt.
            </p>
            <FieldError id="field-date" message={errors.date} />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="field-message"
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65"
            >
              Nachricht{' '}
              <span className="font-normal normal-case tracking-normal text-stone/60">
                (optional)
              </span>
            </label>
            <textarea
              id="field-message"
              name="message"
              rows={4}
              value={values.message}
              onChange={(event) => update('message', event.target.value)}
              maxLength={2000}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'field-message-error' : undefined
              }
              placeholder="Etagen, Umfang, besondere Anforderungen …"
              className={cn(
                inputBase,
                'resize-y',
                errors.message ? inputInvalid : inputNormal,
              )}
            />
            <FieldError id="field-message" message={errors.message} />
          </div>

          <div className="sm:col-span-2">
            <div className="flex items-start gap-3">
              <input
                id="field-privacy"
                name="privacy"
                type="checkbox"
                checked={values.privacy}
                onChange={(event) => update('privacy', event.target.checked)}
                aria-invalid={Boolean(errors.privacy)}
                aria-describedby={
                  errors.privacy ? 'field-privacy-error' : undefined
                }
                aria-required="true"
                className="mt-0.5 size-4 shrink-0 accent-[#C9A227]"
              />
              <label
                htmlFor="field-privacy"
                className="text-[12px] leading-relaxed text-stone"
              >
                Ich habe die{' '}
                <Link
                  to="/datenschutz"
                  onClick={(event) => event.stopPropagation()}
                  className="font-semibold text-ink underline decoration-gold/60 underline-offset-2 hover:text-gold-deep"
                >
                  Datenschutzerklärung
                </Link>{' '}
                gelesen und stimme der Verarbeitung meiner Angaben zur
                Bearbeitung dieser Anfrage zu.{' '}
                <span className="text-gold-deep">*</span>
              </label>
            </div>
            <FieldError id="field-privacy" message={errors.privacy} />
          </div>

          <div
            aria-hidden="true"
            className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
          >
            <label htmlFor="field-company">Firma (bitte leer lassen)</label>
            <input
              id="field-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={(event) => update('company', event.target.value)}
            />
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            size="lg"
            disabled={status === 'submitting'}
            className="w-full sm:w-auto"
          >
            {status === 'submitting' ? (
              <>
                Wird gesendet
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              </>
            ) : (
              <>
                Anfrage senden
                <Send className="size-4" aria-hidden="true" />
              </>
            )}
          </Button>
          <p className="flex items-center gap-2 text-[10px] leading-relaxed text-stone/70">
            <Lock className="size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
            Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet.
          </p>
        </div>

        {status === 'submitting' ? (
          <p className="sr-only" aria-live="polite">
            Ihre Anfrage wird gesendet.
          </p>
        ) : null}
      </form>
    </div>
  )
}
