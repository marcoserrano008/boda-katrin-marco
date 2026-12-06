'use client'

import { useEffect, useId, useState, type CSSProperties } from 'react'

export const PETAL_COLORS = ['#F2B8C6', '#E89AB0', '#B9A3D6', '#FFFFFF'] as const

export type PetalColor = (typeof PETAL_COLORS)[number]

type Petal = {
  id: number
  color: PetalColor
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  swayOne: number
  swayTwo: number
  opacity: number
  blur: number
  rotateXStart: number
  rotateYStart: number
  rotateZStart: number
  rotateXMiddle: number
  rotateYMiddle: number
  rotateZMiddle: number
  rotateXEnd: number
  rotateYEnd: number
  rotateZEnd: number
}

export function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min)
}

export function randomPetalColor(): PetalColor {
  return PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
}

/** Shared watercolor petal SVG used by ambient and interactive petals. */
export function PetalSvg({
  color,
  gradientId,
}: {
  color: PetalColor
  gradientId: string
}) {
  return (
    <svg viewBox="0 0 24 34" width="100%" height="100%" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.84" />
          <stop offset="48%" stopColor={color} stopOpacity="0.78" />
          <stop offset="100%" stopColor={color} stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5C17.5 6 22.2 12.2 21 19.5c-1 6.2-5.6 11.1-9 13C8.3 29.9 3.6 24.8 3 18.2 2.3 11.4 6.5 5.2 12 1.5Z"
        fill={`url(#${gradientId})`}
        stroke={color}
        strokeOpacity="0.3"
        strokeWidth="0.65"
      />
      <path
        d="M11.7 4.2c.9 6.3.9 16.9.2 25.1"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.42"
        strokeWidth="0.55"
      />
    </svg>
  )
}

function createPetals(count: number, isMobile: boolean): Petal[] {
  const minSize = isMobile ? 8 : 10
  const maxSize = isMobile ? 16 : 22

  return Array.from({ length: count }, (_, id) => {
    const duration = randomBetween(8, 16)

    return {
      id,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      left: randomBetween(0, 100),
      size: randomBetween(minSize, maxSize),
      duration,
      delay: -randomBetween(0, duration),
      drift: randomBetween(-110, 110),
      swayOne: randomBetween(-48, 48),
      swayTwo: randomBetween(-48, 48),
      opacity: randomBetween(0.4, 0.8),
      blur: randomBetween(0, 1),
      rotateXStart: randomBetween(-42, 42),
      rotateYStart: randomBetween(-50, 50),
      rotateZStart: randomBetween(-180, 180),
      rotateXMiddle: randomBetween(-55, 55),
      rotateYMiddle: randomBetween(-65, 65),
      rotateZMiddle: randomBetween(-180, 180),
      rotateXEnd: randomBetween(-55, 55),
      rotateYEnd: randomBetween(-65, 65),
      rotateZEnd: randomBetween(-180, 180),
    }
  })
}

export function FallingPetals({ count = 22 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([])
  const [isPaused, setIsPaused] = useState(false)
  const idPrefix = useId().replace(/:/g, '')

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncPetals = () => {
      setIsPaused(document.visibilityState !== 'visible')

      if (reducedMotionQuery.matches) {
        setPetals([])
        return
      }

      const isMobile = mobileQuery.matches
      const visibleCount = isMobile ? Math.min(count, 10) : count
      setPetals(createPetals(visibleCount, isMobile))
    }

    const syncVisibility = () => {
      setIsPaused(document.visibilityState !== 'visible')
    }

    syncPetals()
    document.addEventListener('visibilitychange', syncVisibility)
    mobileQuery.addEventListener('change', syncPetals)
    reducedMotionQuery.addEventListener('change', syncPetals)

    return () => {
      document.removeEventListener('visibilitychange', syncVisibility)
      mobileQuery.removeEventListener('change', syncPetals)
      reducedMotionQuery.removeEventListener('change', syncPetals)
    }
  }, [count])

  if (petals.length === 0) return null

  return (
    <div
      aria-hidden="true"
      className={`falling-petals${isPaused ? ' falling-petals--paused' : ''}`}
    >
      {petals.map((petal) => {
        const gradientId = `falling-petal-gradient-${idPrefix}-${petal.id}`

        return (
          <span
            className="falling-petal"
            key={petal.id}
            style={
              {
                left: `${petal.left}%`,
                width: `${petal.size}px`,
                height: `${petal.size * 1.35}px`,
                filter: `blur(${petal.blur}px)`,
                '--petal-opacity': petal.opacity,
                '--petal-duration': `${petal.duration}s`,
                '--petal-delay': `${petal.delay}s`,
                '--petal-drift': `${petal.drift}px`,
                '--petal-sway-one': `${petal.swayOne}px`,
                '--petal-sway-two': `${petal.swayTwo}px`,
                '--petal-rotate-x-start': `${petal.rotateXStart}deg`,
                '--petal-rotate-y-start': `${petal.rotateYStart}deg`,
                '--petal-rotate-z-start': `${petal.rotateZStart}deg`,
                '--petal-rotate-x-middle': `${petal.rotateXMiddle}deg`,
                '--petal-rotate-y-middle': `${petal.rotateYMiddle}deg`,
                '--petal-rotate-z-middle': `${petal.rotateZMiddle}deg`,
                '--petal-rotate-x-end': `${petal.rotateXEnd}deg`,
                '--petal-rotate-y-end': `${petal.rotateYEnd}deg`,
                '--petal-rotate-z-end': `${petal.rotateZEnd}deg`,
              } as CSSProperties
            }
          >
            <PetalSvg color={petal.color} gradientId={gradientId} />
          </span>
        )
      })}
    </div>
  )
}
