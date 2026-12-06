'use client'

import {
  Church,
  Flower2,
  GlassWater,
  Heart,
  MapPin,
  Music2,
  UtensilsCrossed,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { WeddingReveal } from '@/components/wedding-reveal'
import { LeafDecoration } from '@/components/leaf-decoration'
import { formatWeddingText, type GuestGender, weddingData } from '@/lib/wedding-data'
import { WeddingClosingSections } from '@/components/wedding-closing-sections'

type WeddingDetailsProps = {
  recipientName: string
  confirmationName: string
  guestPasses: string
  guestGender: GuestGender | null
}

const scheduleIcons: Record<(typeof weddingData.schedule)[number]['icon'], LucideIcon> = {
  civil: Church,
  reception: Heart,
  dance: Music2,
  toast: GlassWater,
  dinner: UtensilsCrossed,
  bouquet: Flower2,
}

function LocationMap({
  label,
  mapUrl,
}: {
  label: string
  mapUrl: string
}) {
  return (
    <a
      className={buttonVariants({ variant: 'outline', className: 'map-button' })}
      href={mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={formatWeddingText(weddingData.copy.map.openAriaLabel, {
        venue: label,
      })}
    >
      <MapPin data-icon="inline-start" aria-hidden="true" />
      {weddingData.copy.map.openButton}
    </a>
  )
}

export function WeddingDetails({
  recipientName,
  confirmationName,
  guestPasses,
  guestGender,
}: WeddingDetailsProps) {
  const guestTitle = guestGender
    ? weddingData.copy.guest.titleByGender[guestGender]
    : weddingData.copy.guest.title
  const passLabel =
    Number(guestPasses.trim()) === 1
      ? weddingData.copy.guest.pass
      : weddingData.copy.guest.passes
  const confirmationMessage = formatWeddingText(
    weddingData.confirmation.messageTemplate,
    { name: confirmationName ? ` ${confirmationName}` : '' },
  )
  const confirmationUrl = `https://wa.me/${weddingData.confirmation.whatsappPhoneNumber}?text=${encodeURIComponent(confirmationMessage)}`

  return (
    <>
      <section
        className="wedding-details-section guest-section"
        id="invitado"
        aria-labelledby="guest-title"
      >
        <LeafDecoration side="right" size={260} opacity={0.19} rotate={5} />
        <WeddingReveal className="guest-card">
          <span className="eyebrow">{weddingData.copy.guest.eyebrow}</span>
          <h2 id="guest-title">{guestTitle}</h2>
          <p className="guest-name">{recipientName}</p>
          <span className="guest-divider" aria-hidden="true" />
          <p className="guest-reservation">{weddingData.copy.guest.reservation}</p>
          <p className="guest-pass-count">{guestPasses}</p>
          <p className="guest-pass-label">{passLabel}</p>
          <a
            className={buttonVariants({ className: 'rsvp-button' })}
            href={confirmationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://thesvg.org/icons/whatsapp/mono.svg"
              width="17"
              height="17"
              alt=""
              aria-hidden="true"
              data-icon="inline-start"
            />
            {weddingData.copy.guest.confirmationButton}
          </a>
          <Heart className="guest-heart" aria-hidden="true" />
        </WeddingReveal>
      </section>

      <section
        className="wedding-details-section parents-section"
        id="bendicion"
        aria-labelledby="parents-title"
      >
        <LeafDecoration side="left" size={300} opacity={0.18} rotate={-6} />
        <div className="wedding-details-inner">
          <WeddingReveal className="detail-section-heading">
            <span className="eyebrow">{weddingData.copy.parents.eyebrow}</span>
            <h2 id="parents-title">{weddingData.copy.parents.title}</h2>
            <span className="heading-flourish" aria-hidden="true">❧</span>
          </WeddingReveal>
          <div className="parents-grid">
            <WeddingReveal className="parents-column">
              <UsersRound aria-hidden="true" className="parents-icon" />
              <h3>{weddingData.copy.parents.brideHeading}</h3>
              {weddingData.parents.bride.map((parent) => (
                <p key={parent}>{parent}</p>
              ))}
            </WeddingReveal>
            <WeddingReveal className="parents-column" delay={0.1}>
              <UsersRound aria-hidden="true" className="parents-icon" />
              <h3>{weddingData.copy.parents.groomHeading}</h3>
              {weddingData.parents.groom.map((parent) => (
                <p key={parent}>{parent}</p>
              ))}
            </WeddingReveal>
          </div>
        </div>
      </section>

      <section
        className="wedding-details-section ceremony-section"
        id="ceremonia"
        aria-labelledby="ceremony-title"
      >
        <LeafDecoration side="right" size={275} opacity={0.18} rotate={8} />
        <div className="wedding-details-inner ceremony-layout">
          <WeddingReveal className="church-artwork">
            <Church aria-hidden="true" />
            <span className="church-wash church-wash--one" aria-hidden="true" />
            <span className="church-wash church-wash--two" aria-hidden="true" />
          </WeddingReveal>
          <WeddingReveal className="ceremony-copy">
            <span className="eyebrow">{weddingData.copy.ceremony.eyebrow}</span>
            <h2 id="ceremony-title">{weddingData.copy.ceremony.title}</h2>
            <p className="ceremony-time">{weddingData.date.time}</p>
            <p className="venue-name">{weddingData.places.ceremonyName}</p>
            <LocationMap
              label={weddingData.places.ceremonyName}
              mapUrl={weddingData.places.ceremonyMapUrl}
            />
          </WeddingReveal>
        </div>
      </section>

      <section
        className="wedding-details-section celebration-section"
        id="celebracion"
        aria-labelledby="celebration-title"
      >
        <LeafDecoration side="left" size={325} opacity={0.2} rotate={-4} />
        <div className="wedding-details-inner">
          <WeddingReveal className="detail-section-heading">
            <span className="eyebrow">{weddingData.copy.celebration.eyebrow}</span>
            <h2 id="celebration-title">{weddingData.copy.celebration.title}</h2>
            <p className="venue-name">{weddingData.places.receptionName}</p>
            <p className="venue-note">{weddingData.copy.celebration.venueNote}</p>
            <LocationMap
              label={weddingData.places.receptionName}
              mapUrl={weddingData.places.receptionMapUrl}
            />
          </WeddingReveal>

          <ol
            className="timeline-list"
            aria-label={weddingData.copy.celebration.timelineLabel}
          >
            {weddingData.schedule.map((item, index) => {
              const EventIcon = scheduleIcons[item.icon]

              return (
                <WeddingReveal
                  as="li"
                  className="timeline-item"
                  key={`${item.time}-${item.event}`}
                  delay={Math.min(index * 0.06, 0.24)}
                >
                  <span className="timeline-icon-wrap" aria-hidden="true">
                    <EventIcon />
                  </span>
                  <div className="timeline-event-copy">
                    <time>{item.time}</time>
                    <h3>{item.event}</h3>
                  </div>
                </WeddingReveal>
              )
            })}
          </ol>
        </div>
      </section>
      <WeddingClosingSections />
    </>
  )
}
