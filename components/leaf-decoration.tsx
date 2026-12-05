'use client'

import { useId, type CSSProperties } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type LeafDecorationProps = {
  side: 'left' | 'right'
  size: number
  opacity: number
  rotate: number
}

type LeafPlacement = {
  x: number
  y: number
  angle: number
  tone: 'foliage' | 'olive' | 'pale'
}

const leaves: LeafPlacement[] = [
  { x: 275, y: 572, angle: -62, tone: 'foliage' },
  { x: 256, y: 548, angle: 34, tone: 'olive' },
  { x: 254, y: 520, angle: -58, tone: 'pale' },
  { x: 235, y: 492, angle: 32, tone: 'foliage' },
  { x: 231, y: 465, angle: -57, tone: 'olive' },
  { x: 216, y: 437, angle: 36, tone: 'pale' },
  { x: 207, y: 408, angle: -60, tone: 'foliage' },
  { x: 190, y: 379, angle: 35, tone: 'olive' },
  { x: 181, y: 348, angle: -56, tone: 'pale' },
  { x: 165, y: 318, angle: 39, tone: 'foliage' },
  { x: 151, y: 286, angle: -59, tone: 'olive' },
  { x: 136, y: 254, angle: 35, tone: 'pale' },
  { x: 129, y: 221, angle: -57, tone: 'foliage' },
  { x: 112, y: 189, angle: 36, tone: 'olive' },
  { x: 103, y: 157, angle: -58, tone: 'pale' },
  { x: 87, y: 124, angle: 36, tone: 'foliage' },
  { x: 76, y: 91, angle: -56, tone: 'olive' },
  { x: 58, y: 61, angle: 35, tone: 'pale' },
]

function LeafArtwork({ id }: { id: string }) {
  const leafShapeId = `${id}-shape`

  return (
    <svg
      className="leaf-decoration-svg"
      viewBox="0 0 320 620"
      fill="none"
      role="presentation"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-foliage`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d4d9a6" />
          <stop offset="0.48" stopColor="#a5b05a" />
          <stop offset="1" stopColor="#839044" />
        </linearGradient>
        <linearGradient id={`${id}-olive`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e0e2bd" />
          <stop offset="0.54" stopColor="#aeb77a" />
          <stop offset="1" stopColor="#8d9857" />
        </linearGradient>
        <linearGradient id={`${id}-pale`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e6e7c8" />
          <stop offset="0.58" stopColor="#c4ca91" />
          <stop offset="1" stopColor="#9ca76a" />
        </linearGradient>
        <filter
          id={`${id}-soft-edge`}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
        <path
          id={leafShapeId}
          d="M0 0C-3-10-17-26-17-39C-17-48-10-54-4-49C2-45 3-32 1-23C7-36 14-48 21-46C29-43 27-31 21-21C15-11 6-4 0 0Z"
        />
      </defs>

      <g filter={`url(#${id}-soft-edge)`}>
        <path
          d="M292 617C246 536 245 458 216 389C185 314 147 252 133 181C121 119 102 69 49 15"
          stroke="#a6ad70"
          strokeLinecap="round"
          strokeWidth="3.1"
        />
        <path
          d="M259 552C272 535 289 520 308 514M238 493C220 478 209 461 204 441M215 431C231 414 244 393 249 373M177 337C162 318 153 297 151 275M145 265C162 247 172 225 174 205M118 180C102 164 94 145 91 125M91 119C106 102 113 83 109 64M67 79C52 65 42 47 39 31"
          stroke="#aaaF73"
          strokeLinecap="round"
          strokeWidth="1.8"
        />

        {leaves.map((leaf, index) => (
          <g
            key={`${leaf.x}-${leaf.y}`}
            transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}
          >
            <use
              href={`#${leafShapeId}`}
              fill={`url(#${id}-${leaf.tone})`}
              opacity={index % 3 === 0 ? 0.8 : 0.68}
            />
            <path
              d="M0 0C1-13 3-28 7-43"
              stroke="#788448"
              strokeLinecap="round"
              strokeOpacity="0.42"
              strokeWidth="0.8"
            />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function LeafDecoration({ side, size, opacity, rotate }: LeafDecorationProps) {
  const id = `leaf-${useId().replace(/:/g, '')}`
  const prefersReducedMotion = useReducedMotion()
  const style = {
    '--leaf-size': `${size}px`,
    '--leaf-opacity': opacity,
  } as CSSProperties
  const className = `leaf-decoration leaf-decoration--${side}`
  const artwork = <LeafArtwork id={id} />

  if (prefersReducedMotion) {
    return (
      <div
        className={className}
        style={{ ...style, rotate: `${rotate}deg` }}
        aria-hidden="true"
      >
        {artwork}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, rotate }}
      whileInView={{
        opacity: 1,
        rotate: [rotate, rotate + 1.4, rotate - 0.7, rotate],
      }}
      transition={{
        opacity: { duration: 1.25, ease: 'easeOut' },
        rotate: { duration: 17, repeat: Infinity, ease: 'easeInOut' },
      }}
      viewport={{ once: true, amount: 0.12 }}
      aria-hidden="true"
    >
      {artwork}
    </motion.div>
  )
}
