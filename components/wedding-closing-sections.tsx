'use client'

import Image from 'next/image'
import { Gift, MapPin, Shirt } from 'lucide-react'
import { WeddingReveal } from '@/components/wedding-reveal'
import { LeafDecoration } from '@/components/leaf-decoration'
import { buttonVariants } from '@/components/ui/button'
import { formatWeddingText, weddingData } from '@/lib/wedding-data'

function getGreeting(date = new Date()) {
  const hour = date.getHours()
  const { greetings } = weddingData.giftMessage

  if (hour < 12) return greetings.morning
  if (hour < 19) return greetings.afternoon
  return greetings.evening
}

function buildGiftMessageUrl(greeting: string) {
  const message = formatWeddingText(weddingData.giftMessage.messageTemplate, { greeting })
  return `https://wa.me/${weddingData.giftMessage.whatsappPhoneNumber}?text=${encodeURIComponent(message)}`
}

export function WeddingClosingSections() {
  return (
    <>
      <section
        className="wedding-details-section dress-code-section"
        id="vestimenta"
        aria-labelledby="dress-code-title"
      >
        <LeafDecoration side="right" size={285} opacity={0.19} rotate={-7} />
        <WeddingReveal className="dress-code-card">
          <span className="dress-code-icon" aria-hidden="true">
            <Shirt />
          </span>
          <span className="eyebrow">{weddingData.copy.dressCode.eyebrow}</span>
          <h2 id="dress-code-title">{weddingData.copy.dressCode.title}</h2>
          <p>{weddingData.copy.dressCode.description}</p>
          <p className="dress-code-note">{weddingData.copy.dressCode.note}</p>
        </WeddingReveal>
      </section>

      <section
        className="wedding-details-section gift-section"
        id="regalos"
        aria-labelledby="gift-title"
      >
        <LeafDecoration side="left" size={305} opacity={0.18} rotate={6} />
        <div className="wedding-details-inner gift-layout">
          <WeddingReveal className="gift-copy">
            <span className="gift-icon" aria-hidden="true">
              <Gift />
            </span>
            <span className="eyebrow">{weddingData.copy.gifts.eyebrow}</span>
            <h2 id="gift-title">{weddingData.copy.gifts.title}</h2>
            <p>{weddingData.copy.gifts.description}</p>
            <a
              className="gift-store-map"
              href={weddingData.places.giftStoreMapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={17} aria-hidden="true" />
              <span>{weddingData.copy.gifts.storeMapLabel}</span>
            </a>
          </WeddingReveal>
          <WeddingReveal className="gift-qr-wrap" delay={0.1}>
            <div className="gift-qr-artwork">
              <Image
                src="/images/wedding-gift-qr.webp"
                alt={weddingData.copy.gifts.qrAlt}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                width={406}
                height={488}
                sizes="(max-width: 680px) 78vw, 330px"
                className="gift-qr-image"
              />
            </div>
            <p className="gift-qr-caption">{weddingData.copy.gifts.qrCaption}</p>
            <p className="gift-qr-hint">{weddingData.copy.gifts.messageHint}</p>
            <a
              className={buttonVariants({ className: 'rsvp-button gift-message-button' })}
              href={buildGiftMessageUrl(weddingData.giftMessage.greetings.afternoon)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => {
                // El saludo se calcula al tocar el botón, según la hora del invitado
                event.currentTarget.href = buildGiftMessageUrl(getGreeting())
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://thesvg.org/icons/whatsapp/mono.svg"
                width="17"
                height="17"
                alt=""
                aria-hidden="true"
                data-icon="inline-start"
              />
              {weddingData.copy.gifts.messageButton}
            </a>
          </WeddingReveal>
        </div>
      </section>

    </>
  )
}