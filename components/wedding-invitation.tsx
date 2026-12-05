'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, Heart } from 'lucide-react'
import Image from 'next/image'
import { WeddingDetails } from '@/components/wedding-details'
import { WeddingReveal } from '@/components/wedding-reveal'
import { FallingPetals } from '@/components/falling-petals'
import { LeafDecoration } from '@/components/leaf-decoration'
import { formatWeddingText, weddingData } from '@/lib/wedding-data'

type WeddingInvitationProps = {
  recipientName: string
  confirmationName: string
  guestPasses: string
}

type CountdownValues = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const calendarCells = Array.from({ length: 35 }, (_, index) => {
  const day = index - 1
  return day < 1 || day > 31 ? null : day
})
const calendarWeeks = Array.from({ length: 5 }, (_, week) =>
  calendarCells.slice(week * 7, week * 7 + 7),
)

function getCountdownValues(): CountdownValues {
  const distance = Math.max(
    0,
    new Date(weddingData.date.isoStart).getTime() - Date.now(),
  )
  const second = 1000
  const minute = second * 60
  const hour = minute * 60
  const day = hour * 24

  return {
    days: Math.floor(distance / day),
    hours: Math.floor((distance % day) / hour),
    minutes: Math.floor((distance % hour) / minute),
    seconds: Math.floor((distance % minute) / second),
  }
}

function CountdownUnit({
  value,
  label,
}: {
  value: number | null
  label: string
}) {
  const prefersReducedMotion = useReducedMotion()
  const formattedValue = String(value ?? 0).padStart(2, '0')

  return (
    <div className="countdown-unit">
      <span className="countdown-value" aria-hidden="true">
        {prefersReducedMotion ? (
          formattedValue
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={formattedValue}
              className="countdown-digit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              {formattedValue}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
      <span className="countdown-label">{label}</span>
    </div>
  )
}

function LiveCountdown() {
  const [countdown, setCountdown] = useState<CountdownValues | null>(null)
  const spokenCountdown = countdown
    ? formatWeddingText(weddingData.copy.countdown.remaining, {
        days: countdown.days,
        hours: countdown.hours,
        minutes: countdown.minutes,
        seconds: countdown.seconds,
      })
    : weddingData.copy.countdown.calculating
  const values = [
    countdown?.days ?? null,
    countdown?.hours ?? null,
    countdown?.minutes ?? null,
    countdown?.seconds ?? null,
  ]

  useEffect(() => {
    const updateCountdown = () => setCountdown(getCountdownValues())
    updateCountdown()
    const timer = window.setInterval(updateCountdown, 1000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div
      className="countdown-grid"
      role="timer"
      aria-label={formatWeddingText(weddingData.copy.countdown.ariaLabel, {
        remaining: spokenCountdown,
      })}
      aria-live="off"
    >
      {weddingData.copy.countdown.labels.map((label, index) => (
        <CountdownUnit
          key={`${label}-${index}`}
          value={values[index]}
          label={label}
        />
      ))}
    </div>
  )
}

function WeddingCalendar() {
  return (
    <div className="calendar-card">
      <div className="calendar-heading">
        <span className="calendar-kicker">{weddingData.copy.calendar.kicker}</span>
        <CalendarDays aria-hidden="true" className="calendar-icon" />
      </div>
      <h3 className="calendar-month">
        {weddingData.date.month}{' '}<span>{weddingData.date.year}</span>
      </h3>
      <table
        className="calendar-table"
        aria-label={formatWeddingText(weddingData.copy.calendar.label, {
          month: weddingData.date.month.toLowerCase(),
          year: weddingData.date.year,
        })}
      >
        <thead>
          <tr>
            {weddingData.copy.calendar.dayLabels.map((label, index) => (
              <th scope="col" key={`${label}-${index}`}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {calendarWeeks.map((week, weekIndex) => (
            <tr key={`week-${weekIndex}`}>
              {week.map((day, dayIndex) => (
                <td
                  key={`day-${weekIndex}-${dayIndex}`}
                  aria-label={
                    day === Number(weddingData.date.day)
                      ? formatWeddingText(weddingData.copy.calendar.selectedDay, {
                          weekday: weddingData.date.weekday,
                          day: weddingData.date.day,
                          month: weddingData.date.month.toLowerCase(),
                          year: weddingData.date.year,
                        })
                      : undefined
                  }
                  className={
                    day === Number(weddingData.date.day)
                      ? 'calendar-day calendar-day--wedding'
                      : 'calendar-day'
                  }
                >
                  {day === Number(weddingData.date.day) ? (
                    <span className="calendar-heart-date">
                      <Heart aria-hidden="true" fill="currentColor" />
                      <span>{day}</span>
                    </span>
                  ) : (
                    day
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="calendar-note">{weddingData.copy.calendar.note}</p>
    </div>
  )
}

export function WeddingInvitation({
  recipientName,
  confirmationName,
  guestPasses,
}: WeddingInvitationProps) {
  const [isOpening, setIsOpening] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const heroHeadingRef = useRef<HTMLHeadingElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (hasEntered) heroHeadingRef.current?.focus({ preventScroll: true })
  }, [hasEntered])

  function openInvitation() {
    if (isOpening) return
    setIsOpening(true)
    window.setTimeout(() => setHasEntered(true), prefersReducedMotion ? 100 : 900)
  }

  return (
    <>
      <AnimatePresence>
        {!hasEntered && (
          <motion.section
            key="invitation-cover"
            className="invitation-cover"
            aria-label={weddingData.copy.cover.regionLabel}
            initial={false}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { clipPath: 'inset(0 0 100% 0)', opacity: 0.7 }
            }
            transition={{ duration: prefersReducedMotion ? 0.18 : 0.85, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="cover-frame" aria-hidden="true" />
            <span className="cover-flower cover-flower--top" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="cover-flower cover-flower--bottom" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="cover-content">
              <p className="cover-eyebrow">{weddingData.copy.cover.eyebrow}</p>
              <p className="cover-recipient">{recipientName}</p>
              <p className="cover-passes">{guestPasses}</p>
              <div className="seal-control">
                <motion.button
                  type="button"
                  className="wax-seal"
                  onClick={openInvitation}
                  disabled={isOpening}
                  aria-label={formatWeddingText(
                    weddingData.copy.cover.sealAriaLabel,
                    { couple: weddingData.couple.displayNames },
                  )}
                  animate={
                    isOpening
                      ? { scale: 0.72, rotate: 14, opacity: 0, filter: 'blur(3px)' }
                      : { scale: 1, rotate: 0, opacity: 1, filter: 'blur(0px)' }
                  }
                  whileHover={prefersReducedMotion || isOpening ? undefined : { scale: 1.05, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: prefersReducedMotion ? 0.12 : 0.5, ease: 'easeInOut' }}
                >
                </motion.button>
                <AnimatePresence>
                  {isOpening && (
                    <>
                      <motion.span
                        className="wax-shard wax-shard--one"
                        initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                        animate={{ opacity: 0, x: -38, y: -34, rotate: -36 }}
                        transition={{ duration: 0.66, ease: 'easeOut' }}
                        aria-hidden="true"
                      />
                      <motion.span
                        className="wax-shard wax-shard--two"
                        initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                        animate={{ opacity: 0, x: 42, y: -24, rotate: 32 }}
                        transition={{ duration: 0.72, ease: 'easeOut', delay: 0.04 }}
                        aria-hidden="true"
                      />
                      <motion.span
                        className="wax-shard wax-shard--three"
                        initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                        animate={{ opacity: 0, x: -15, y: 43, rotate: 55 }}
                        transition={{ duration: 0.62, ease: 'easeOut', delay: 0.03 }}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </AnimatePresence>
              </div>
              <p className="cover-instruction">
                {isOpening
                  ? weddingData.copy.cover.openingMessage
                  : weddingData.copy.cover.openInstruction}
              </p>
              <p className="cover-monogram">
                {weddingData.couple.bride}{' '}
                <span>{weddingData.couple.connector}</span>{' '}
                {weddingData.couple.groom}
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {hasEntered && <FallingPetals count={22} />}

      <main
        className="wedding-page"
        aria-hidden={!hasEntered}
        inert={!hasEntered}
        data-recipient-name={recipientName}
        data-guest-passes={guestPasses}
      >
        <section className="hero-section" id="inicio" aria-labelledby="hero-title">
          <LeafDecoration side="right" size={320} opacity={0.2} rotate={-9} />
          <WeddingReveal className="hero-content">
            <span className="eyebrow">{weddingData.copy.hero.eyebrow}</span>
            <p className="hero-intro">{weddingData.copy.hero.introduction}</p>
            <h1 id="hero-title" className="hero-names" ref={heroHeadingRef} tabIndex={-1}>
              <span>{weddingData.couple.bride}</span>
              <span className="hero-ampersand">{weddingData.couple.connector}</span>
              <span>{weddingData.couple.groom}</span>
            </h1>
            <div className="hero-artwork-wrap">
              <div className="hero-artwork-frame">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/novios_imagen-IyBG8DkY0Ubce8roWDzzyx9q3ijj5b.jpeg"
                  alt={formatWeddingText(
                    weddingData.copy.hero.illustrationAlt,
                    { couple: weddingData.couple.displayNames },
                  )}
                  fill
                  preload
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 58vw, 420px"
                  className="hero-artwork"
                />
              </div>
              <span className="artwork-caption" aria-hidden="true">
                {weddingData.date.artworkCaption}
              </span>
            </div>
            <blockquote className="wedding-verse">
              <span className="verse-ornament" aria-hidden="true">❧</span>
              <p>“{weddingData.phrase.text}”</p>
              <cite>— {weddingData.phrase.attribution}</cite>
            </blockquote>
          </WeddingReveal>
          <span className="hero-side-note" aria-hidden="true">
            {weddingData.copy.hero.sideNote}
          </span>
        </section>

        <section className="date-section" id="fecha" aria-labelledby="date-title">
          <LeafDecoration side="left" size={290} opacity={0.18} rotate={7} />
          <div className="date-section-inner">
            <WeddingReveal className="section-heading">
              <span className="eyebrow">{weddingData.copy.date.eyebrow}</span>
              <h2 id="date-title">{weddingData.copy.date.title}</h2>
              <p className="section-script">{weddingData.copy.date.subheading}</p>
            </WeddingReveal>

            <div className="date-layout">
              <WeddingReveal className="date-details">
                <div className="date-details-topline">
                  <span className="date-flourish" aria-hidden="true" />
                  <span>{weddingData.copy.date.topline}</span>
                </div>
                <p className="date-weekday">{weddingData.date.weekday}</p>
                <div className="date-mainline">
                  <span className="date-number">{weddingData.date.day}</span>
                  <span className="date-month-year">
                    <span>{weddingData.date.month}</span>
                    <span>{weddingData.date.year}</span>
                  </span>
                </div>
                <span className="date-divider" aria-hidden="true" />
                <p className="date-time">{weddingData.date.time}</p>
              </WeddingReveal>

              <WeddingReveal className="calendar-reveal" delay={0.12}>
                <WeddingCalendar />
              </WeddingReveal>
            </div>

            <WeddingReveal className="countdown-panel" delay={0.06}>
              <div className="countdown-heading">
                <span className="countdown-heart" aria-hidden="true"><Heart fill="currentColor" /></span>
                <h3>{weddingData.copy.countdown.heading}</h3>
                <p>{weddingData.copy.countdown.subheading}</p>
              </div>
              <LiveCountdown />
            </WeddingReveal>

            <WeddingReveal className="closing-note">
              <span className="closing-rule" aria-hidden="true" />
              <p>{weddingData.copy.invitation.closingNote}</p>
              <span className="closing-signature">{weddingData.couple.initials}</span>
            </WeddingReveal>
          </div>
          </section>
          <WeddingDetails
            recipientName={recipientName}
            confirmationName={confirmationName}
            guestPasses={guestPasses}
          />
        </main>
      </>
  )
}
