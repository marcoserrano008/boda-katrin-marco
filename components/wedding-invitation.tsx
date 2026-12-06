'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, Heart, Volume2, VolumeX } from 'lucide-react'
import Image from 'next/image'
import { WeddingDetails } from '@/components/wedding-details'
import { WeddingReveal } from '@/components/wedding-reveal'
import { FallingPetals } from '@/components/falling-petals'
import { InteractivePetals } from '@/components/interactive-petals'
import { LeafDecoration } from '@/components/leaf-decoration'
import { formatWeddingText, type GuestGender, weddingData } from '@/lib/wedding-data'

type WeddingInvitationProps = {
  recipientName: string
  confirmationName: string
  guestPasses: string
  guestGender: GuestGender | null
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
  guestGender,
}: WeddingInvitationProps) {
  const [isOpening, setIsOpening] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [showMusicHint, setShowMusicHint] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const pausedByFocusRef = useRef(false)
  const pausedByUserRef = useRef(false)
  const heroHeadingRef = useRef<HTMLHeadingElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const coverRecipientLabel = guestGender
    ? weddingData.copy.cover.recipientLabelByGender[guestGender]
    : weddingData.copy.cover.recipientLabelByGender.default

  useEffect(() => {
    const root = document.documentElement
    if (!hasEntered) {
      window.scrollTo(0, 0)
      root.classList.add('cover-scroll-locked')
    } else {
      root.classList.remove('cover-scroll-locked')
    }

    return () => {
      root.classList.remove('cover-scroll-locked')
    }
  }, [hasEntered])

  useEffect(() => {
    if (hasEntered) heroHeadingRef.current?.focus({ preventScroll: true })
  }, [hasEntered])

  useEffect(() => {
    if (!hasEntered) return
    setShowMusicHint(true)
    const timer = window.setTimeout(() => setShowMusicHint(false), 4500)
    return () => window.clearTimeout(timer)
  }, [hasEntered])

  useEffect(() => {
    const pauseForUnfocus = () => {
      const audio = audioRef.current
      if (!audio || audio.paused) return
      pausedByFocusRef.current = true
      audio.pause()
    }

    const resumeForFocus = () => {
      const audio = audioRef.current
      if (!audio || !pausedByFocusRef.current || pausedByUserRef.current) return
      if (document.hidden) return
      pausedByFocusRef.current = false
      audio.volume = 0.3
      void audio.play().catch(() => {
        setIsMusicPlaying(false)
      })
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseForUnfocus()
      } else if (document.hasFocus()) {
        resumeForFocus()
      }
    }

    const handleFocus = () => {
      if (!document.hidden) resumeForFocus()
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('blur', pauseForUnfocus)
    window.addEventListener('pagehide', pauseForUnfocus)
    window.addEventListener('focus', handleFocus)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('blur', pauseForUnfocus)
      window.removeEventListener('pagehide', pauseForUnfocus)
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  function openInvitation() {
    if (isOpening) return
    setIsOpening(true)
    pausedByUserRef.current = false
    pausedByFocusRef.current = false
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.3
      void audio.play().catch(() => {
        setIsMusicPlaying(false)
      })
    }
    window.setTimeout(() => setHasEntered(true), prefersReducedMotion ? 120 : 980)
  }

  function toggleMusic() {
    setShowMusicHint(false)
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.3
    if (audio.paused) {
      pausedByUserRef.current = false
      pausedByFocusRef.current = false
      void audio.play().catch(() => {
        setIsMusicPlaying(false)
      })
    } else {
      pausedByUserRef.current = true
      pausedByFocusRef.current = false
      audio.pause()
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/wedding-music.mp3"
        preload="none"
        loop
        playsInline
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />
      <InteractivePetals />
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
                : { opacity: 0 }
            }
            transition={{ duration: prefersReducedMotion ? 0.16 : 0.35, ease: 'easeOut' }}
          >
            <motion.div
              className="cover-frame"
              aria-hidden="true"
              initial={false}
              animate={{ opacity: isOpening ? 0 : 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
            <motion.span
              className="cover-flower cover-flower--top"
              aria-hidden="true"
              initial={false}
              animate={{ opacity: isOpening ? 0 : 0.78 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <i />
              <i />
              <i />
            </motion.span>
            <motion.span
              className="cover-flower cover-flower--bottom"
              aria-hidden="true"
              initial={false}
              animate={{ opacity: isOpening ? 0 : 0.78 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <i />
              <i />
              <i />
            </motion.span>

            <div className="envelope-stage">
              <motion.div
                className="envelope-pocket"
                initial={false}
                animate={
                  isOpening && !prefersReducedMotion
                    ? { y: '66svh', opacity: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{ duration: 0.85, delay: 0.16, ease: [0.4, 0, 0.2, 1] }}
              >
                <svg
                  className="envelope-pocket-svg"
                  viewBox="0 0 1000 620"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 0 0 L 500 115 L 1000 0 L 1000 620 L 0 620 Z"
                    className="envelope-paper-fill"
                  />
                  <path
                    d="M 0 0 L 500 115 L 1000 0"
                    className="envelope-crease-stroke"
                    fill="none"
                  />
                  <path
                    d="M 0 620 L 420 280 M 1000 620 L 580 280"
                    className="envelope-side-crease"
                    fill="none"
                  />
                </svg>
                <div className="envelope-pocket-content">
                  <p className="cover-instruction">
                    {isOpening
                      ? weddingData.copy.cover.openingMessage
                      : weddingData.copy.cover.openInstruction}
                  </p>
                  <div className="cover-guest">
                    <p className="cover-recipient-label">{coverRecipientLabel}</p>
                    <p className="cover-recipient">{recipientName}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="envelope-flap"
                initial={false}
                animate={
                  isOpening && !prefersReducedMotion
                    ? { rotateX: 168, opacity: [1, 1, 0] }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.85,
                  delay: 0.1,
                  ease: [0.45, 0, 0.25, 1],
                  times: [0, 0.68, 1],
                }}
              >
                <svg
                  className="envelope-flap-svg"
                  viewBox="0 0 1000 540"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 0 0 L 1000 0 L 1000 390 Q 560 505 500 528 Q 440 505 0 390 Z"
                    className="envelope-flap-fill"
                  />
                  <path
                    d="M 0 390 Q 440 505 500 528 Q 560 505 1000 390"
                    className="envelope-flap-stroke"
                    fill="none"
                  />
                </svg>
                <div className="envelope-flap-content">
                  <p className="cover-eyebrow">{weddingData.copy.cover.eyebrow}</p>
                  <p className="cover-monogram">
                    {weddingData.couple.bride}{' '}
                    <span>{weddingData.couple.connector}</span>{' '}
                    {weddingData.couple.groom}
                  </p>
                </div>
              </motion.div>

              <div className="seal-control seal-control--envelope">
                {!isOpening && <span className="wax-seal-glow" aria-hidden="true" />}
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
                      : prefersReducedMotion
                        ? { scale: 1, rotate: 0, opacity: 1, filter: 'blur(0px)' }
                        : {
                            scale: [1, 1.07, 1, 1.04, 1],
                            rotate: 0,
                            opacity: 1,
                            filter: 'blur(0px)',
                          }
                  }
                  whileHover={prefersReducedMotion || isOpening ? undefined : { scale: 1.08, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={
                    isOpening || prefersReducedMotion
                      ? { duration: prefersReducedMotion ? 0.12 : 0.42, ease: 'easeInOut' }
                      : {
                          scale: {
                            duration: 2.1,
                            repeat: Infinity,
                            repeatDelay: 0.45,
                            ease: 'easeInOut',
                            times: [0, 0.18, 0.36, 0.54, 1],
                          },
                          duration: 0.42,
                          ease: 'easeInOut',
                        }
                  }
                >
                </motion.button>
                <AnimatePresence>
                  {isOpening && (
                    <>
                      <motion.span
                        className="wax-shard wax-shard--one"
                        initial={{ opacity: 0, scale: 0.6, x: 0, y: 0, rotate: 0 }}
                        animate={{
                          opacity: [0, 0.95, 0],
                          scale: [0.6, 1.05, 0.55],
                          x: -44,
                          y: -36,
                          rotate: -38,
                        }}
                        transition={{ duration: 0.66, ease: 'easeOut', times: [0, 0.25, 1] }}
                        aria-hidden="true"
                      />
                      <motion.span
                        className="wax-shard wax-shard--two"
                        initial={{ opacity: 0, scale: 0.6, x: 0, y: 0, rotate: 0 }}
                        animate={{
                          opacity: [0, 0.95, 0],
                          scale: [0.6, 1.05, 0.55],
                          x: 46,
                          y: -26,
                          rotate: 34,
                        }}
                        transition={{ duration: 0.72, ease: 'easeOut', delay: 0.04, times: [0, 0.25, 1] }}
                        aria-hidden="true"
                      />
                      <motion.span
                        className="wax-shard wax-shard--three"
                        initial={{ opacity: 0, scale: 0.6, x: 0, y: 0, rotate: 0 }}
                        animate={{
                          opacity: [0, 0.95, 0],
                          scale: [0.6, 1.05, 0.55],
                          x: -16,
                          y: 45,
                          rotate: 55,
                        }}
                        transition={{ duration: 0.62, ease: 'easeOut', delay: 0.03, times: [0, 0.25, 1] }}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {hasEntered && <FallingPetals count={22} />}
      {hasEntered && (
        <motion.button
          type="button"
          className="music-toggle"
          onClick={toggleMusic}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          aria-label={isMusicPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo'}
          aria-pressed={isMusicPlaying}
        >
          <AnimatePresence initial={false}>
            {showMusicHint && isMusicPlaying && (
              <motion.span
                key="music-hint"
                className="music-toggle-label"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, width: 0, marginRight: 0 }
                }
                animate={{ opacity: 1, width: 'auto', marginRight: 8 }}
                exit={{ opacity: 0, width: 0, marginRight: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.12 : 0.32,
                  ease: 'easeInOut',
                }}
              >
                Clic aquí para silenciar
              </motion.span>
            )}
          </AnimatePresence>
          <span className="music-toggle-icon" aria-hidden="true">
            {isMusicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </span>
        </motion.button>
      )}

      <main
        className={hasEntered ? 'wedding-page' : 'wedding-page wedding-page--locked'}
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
            guestGender={guestGender}
          />
        </main>
      </>
  )
}
