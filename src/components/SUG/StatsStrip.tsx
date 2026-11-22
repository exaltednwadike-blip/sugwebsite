'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export interface HomepageStat {
  label: string
  value: number
  href: string
}

const DURATION_MS = 1400

function useCountUp(target: number, start: boolean, enabled: boolean): number {
  const [value, setValue] = useState(target)

  useEffect(() => {
    if (!enabled) return
    if (!start) {
      setValue(0)
      return
    }
    let frame = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - t0) / DURATION_MS, 1)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, start, enabled])

  return value
}

function Stat({ stat, index, start, enabled }: { stat: HomepageStat; index: number; start: boolean; enabled: boolean }) {
  const value = useCountUp(stat.value, start, enabled)
  return (
    <Link className="rs-stat" href={stat.href} style={{ ['--i' as string]: index }}>
      <span aria-hidden="true" className="rs-stat-num">
        {value.toLocaleString('en-NG')}
      </span>
      <span className="rs-stat-label">
        <span className="sr-only">{stat.value.toLocaleString('en-NG')} </span>
        {stat.label}
      </span>
    </Link>
  )
}

export function StatsStrip({ stats }: { stats: HomepageStat[] }) {
  const ref = useRef<HTMLElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    setEnabled(true)
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (stats.length === 0) return null

  return (
    <section
      aria-label="The Union in numbers"
      className="rs-stats"
      data-inview={inView ? '' : undefined}
      data-ready={enabled ? '' : undefined}
      ref={ref}
    >
      {stats.map((stat, i) => (
        <Stat enabled={enabled} index={i} key={stat.label} start={inView} stat={stat} />
      ))}
    </section>
  )
}
