'use client'

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import {
  PetalSvg,
  randomBetween,
  randomPetalColor,
  type PetalColor,
} from '@/components/falling-petals'

type BurstPetal = {
  id: number
  left: number
  top: number
  size: number
  color: PetalColor
  duration: number
  opacity: number
  burstX: number
  burstY: number
  swayOne: number
  swayTwo: number
  fallOne: number
  fallTwo: number
  fallEnd: number
  drift: number
  rotStart: number
  rotMid: number
  rotEnd: number
  rotX: number
  rotY: number
  rotXEnd: number
  rotYEnd: number
}

const MAX_ACTIVE_PETALS = 90

function buildBurstPetals(
  x: number,
  y: number,
  viewportHeight: number,
  count: number,
  isTrail: boolean,
  nextId: () => number,
): BurstPetal[] {
  const fallEnd = Math.max(180, viewportHeight - y + 90)
  const fallRatio = Math.max(0.45, fallEnd / Math.max(viewportHeight, 1))

  return Array.from({ length: count }, (_, index) => {
    const size = isTrail ? randomBetween(10, 17) : randomBetween(11, 20)
    const angle = isTrail
      ? randomBetween(0, Math.PI * 2)
      : (index / count) * Math.PI * 2 + randomBetween(-0.35, 0.35)
    const speed = isTrail ? randomBetween(16, 36) : randomBetween(26, 62)
    const burstX = Math.cos(angle) * speed
    const burstY = Math.sin(angle) * speed * 0.72 - randomBetween(4, 16)

    return {
      id: nextId(),
      left: x - size / 2,
      top: y - (size * 1.35) / 2,
      size,
      color: randomPetalColor(),
      duration: randomBetween(7.5, 12.5) * fallRatio,
      opacity: randomBetween(0.55, 0.88),
      burstX,
      burstY,
      swayOne: burstX + randomBetween(-52, 52),
      swayTwo: burstX + randomBetween(-70, 70),
      fallOne: burstY + fallEnd * 0.25,
      fallTwo: burstY + fallEnd * 0.6,
      fallEnd,
      drift: burstX + randomBetween(-100, 100),
      rotStart: randomBetween(-160, 160),
      rotMid: randomBetween(-220, 220),
      rotEnd: randomBetween(-340, 340),
      rotX: randomBetween(-55, 55),
      rotY: randomBetween(-65, 65),
      rotXEnd: randomBetween(-85, 85),
      rotYEnd: randomBetween(-95, 95),
    }
  })
}

/** Emits watercolor petals on tap, click, and drag that fall like the ambient petals. */
export function InteractivePetals() {
  const [petals, setPetals] = useState<BurstPetal[]>([])
  const idCounterRef = useRef(0)
  const isMouseDownRef = useRef(false)
  const lastSpawnRef = useRef({ x: 0, y: 0, time: 0 })
  const idPrefix = useId().replace(/:/g, '')

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotionQuery.matches) return

    const spawnAt = (x: number, y: number, count: number, isTrail: boolean) => {
      if (reducedMotionQuery.matches) return
      const created = buildBurstPetals(
        x,
        y,
        window.innerHeight,
        count,
        isTrail,
        () => ++idCounterRef.current,
      )
      setPetals((prev) => [...prev, ...created].slice(-MAX_ACTIVE_PETALS))
    }

    const maybeSpawnTrail = (x: number, y: number) => {
      const now = performance.now()
      const dx = x - lastSpawnRef.current.x
      const dy = y - lastSpawnRef.current.y
      const distSq = dx * dx + dy * dy
      if (now - lastSpawnRef.current.time < 48 || distSq < 400) return

      lastSpawnRef.current = { x, y, time: now }
      spawnAt(x, y, 2, true)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      if (event.pointerType === 'mouse') {
        isMouseDownRef.current = true
      }
      lastSpawnRef.current = {
        x: event.clientX,
        y: event.clientY,
        time: performance.now(),
      }
      spawnAt(event.clientX, event.clientY, 6, false)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      if (!isMouseDownRef.current && event.buttons !== 1) return
      maybeSpawnTrail(event.clientX, event.clientY)
    }

    const handlePointerUp = () => {
      isMouseDownRef.current = false
    }

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (!touch) return
      maybeSpawnTrail(touch.clientX, touch.clientY)
    }

    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    window.addEventListener('pointercancel', handlePointerUp, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  if (petals.length === 0) return null

  return (
    <div aria-hidden="true" className="interactive-petals">
      {petals.map((petal) => {
        const gradientId = `interactive-petal-${idPrefix}-${petal.id}`

        return (
          <span
            key={petal.id}
            className="interactive-petal"
            onAnimationEnd={() =>
              setPetals((prev) => prev.filter((item) => item.id !== petal.id))
            }
            style={
              {
                left: `${petal.left}px`,
                top: `${petal.top}px`,
                width: `${petal.size}px`,
                height: `${petal.size * 1.35}px`,
                '--petal-opacity': petal.opacity,
                '--petal-duration': `${petal.duration}s`,
                '--petal-burst-x': `${petal.burstX}px`,
                '--petal-burst-y': `${petal.burstY}px`,
                '--petal-sway-one': `${petal.swayOne}px`,
                '--petal-sway-two': `${petal.swayTwo}px`,
                '--petal-fall-one': `${petal.fallOne}px`,
                '--petal-fall-two': `${petal.fallTwo}px`,
                '--petal-fall-end': `${petal.fallEnd}px`,
                '--petal-drift': `${petal.drift}px`,
                '--petal-rot-start': `${petal.rotStart}deg`,
                '--petal-rot-mid': `${petal.rotMid}deg`,
                '--petal-rot-end': `${petal.rotEnd}deg`,
                '--petal-rot-x': `${petal.rotX}deg`,
                '--petal-rot-y': `${petal.rotY}deg`,
                '--petal-rot-x-end': `${petal.rotXEnd}deg`,
                '--petal-rot-y-end': `${petal.rotYEnd}deg`,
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
