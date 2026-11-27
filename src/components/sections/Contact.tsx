import type { ReactNode } from 'react'
import { Clock, Info, Mail, MapPin, MapPinned, Phone } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { ContactForm } from '@/components/sections/ContactForm'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'

function PlaceholderBadge() {
  return (
    <span className="inline-flex border border-gold/40 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-gold-deep">
      Platzhalter
    </span>
  )
}

type ContactRowProps = {
  icon: typeof Phone
  label: string
  children: ReactNode
  placeholder?: boolean
}

function ContactRow({
  icon: Icon,
  label,
  children,
  placeholder = false,
}: ContactRowProps) {
  return (
    <div className="flex gap-4 border-b border-ink/10 py-4 first:pt-0 last:border-0 last:pb-0">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 text-gold-deep">
        <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-stone/70">
            {label}
          </p>
          {placeholder ? <PlaceholderBadge /> : null}
        </div>
        <div className="mt-1.5 text-sm leading-relaxed text-ink">
          {children}
        </div>
      </div>
    </div>
  )
}

export function Contact() {
  const phone = siteConfig.contact.phone
  const email = siteConfig.contact.email

  return (
    <section
      id="kontakt"
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 overflow-hidden bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.07),transparent_65%)]"
      />
      <div className="container-luxe relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeader
                  id="contact-title"
                  eyebrow="07 — Kontakt"
                  title={
                    <>
                      Kontaktieren <span className="gold-text italic">Sie uns</span>
                    </>
                  }
                  description="Erzählen Sie uns von Ihrem Vorhaben. Wir prüfen Ihre Angaben und melden uns mit einem passenden Angebot bei Ihnen."
                />
              </Reveal>

              <Reveal delay={0.1} className="mt-9">
                <div className="border-t border-ink/10">
                  <ContactRow
                    icon={Phone}
                    label={phone.label}
                    placeholder={!phone.href}
                  >
                    {phone.href ? (
                      <a
                        href={phone.href}
                        className="font-medium text-ink underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-deep"
                      >
                        {phone.value}
                      </a>
                    ) : (
                      <span className="text-stone">{phone.value}</span>
                    )}
                  </ContactRow>

                  <ContactRow
                    icon={Mail}
                    label={email.label}
                    placeholder={!email.href}
                  >
                    {email.href ? (
                      <a
                        href={email.href}
                        className="font-medium text-ink underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-deep"
                      >
                        {email.value}
                      </a>
                    ) : (
                      <span className="text-stone">{email.value}</span>
                    )}
                  </ContactRow>

                  <ContactRow
                    icon={MapPin}
                    label={siteConfig.contact.address.label}
                    placeholder
                  >
                    <span className="text-stone">
                      {siteConfig.contact.address.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </ContactRow>

                  <ContactRow
                    icon={Clock}
                    label={siteConfig.contact.hours.label}
                    placeholder
                  >
                    <span className="text-stone">
                      {siteConfig.contact.hours.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </ContactRow>
                </div>
              </Reveal>

              <Reveal delay={0.16} className="mt-7">
                <div className="flex items-start gap-3 border border-gold/30 bg-cream-2 p-4">
                  <MapPinned
                    className="mt-0.5 size-4 shrink-0 text-gold-deep"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-stone/70">
                      Einsatzgebiet
                    </p>
                    <p className="mt-1 text-[13px] text-ink">
                      {siteConfig.serviceArea}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-2.5 text-[10px] leading-relaxed text-stone/65">
                  <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
                  <p>
                    Die Kontaktdaten sind Platzhalter und werden vor der
                    Veröffentlichung durch die tatsächlichen Firmenangaben
                    ersetzt.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal className="lg:col-span-7" delay={0.08} y={30}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
