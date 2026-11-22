import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, FileText, FolderOpen, Search, ShieldCheck } from 'lucide-react'

import { heroContent, utilityCards, type HomepageNewsItem } from '@/data/homepage'
import type { HomepageEvent, HomepageExecutive } from '@/data/homepageRoundTwo'
import { LatestNews } from './LatestNews'
import { RoundTwoSections } from './RoundTwoSections'
import { StatsStrip, type HomepageStat } from './StatsStrip'

interface HomepageProps {
  events: HomepageEvent[]
  executives: HomepageExecutive[]
  eventsArePlaceholder: boolean
  executivesArePlaceholder: boolean
  newsItems: HomepageNewsItem[]
  stats: HomepageStat[]
}

/** Splits the headline into words for the reveal; the last two words get the marker highlight. */
function HeroWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean)
  const highlightFrom = words.length >= 3 ? words.length - 2 : words.length
  return (
    <span aria-hidden="true">
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span
            className={i >= highlightFrom ? 'rs-hero-word rs-hero-hl' : 'rs-hero-word'}
            style={{ ['--i' as string]: i }}
          >
            {word}
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  )
}

const hubIcons = {
  memos: FileText,
  resources: FolderOpen,
  lost: Search,
  welfare: ShieldCheck,
} as const

export function Homepage({
  events,
  executives,
  eventsArePlaceholder,
  executivesArePlaceholder,
  newsItems,
  stats,
}: HomepageProps) {
  return (
    <main className="rs-main">
      <div className="rs-wrap">
        <section aria-labelledby="rs-hero-title" className="rs-hero">
          <div className="rs-hero-media">
            <Image
              alt={heroContent.imageAlt}
              className="rs-hero-img"
              fill
              priority
              sizes="(min-width: 1200px) 1200px, 100vw"
              src={heroContent.image}
              unoptimized
            />
          </div>
          <div className="rs-hero-copy">
            <h1 aria-label={heroContent.headline} id="rs-hero-title">
              <HeroWords text={heroContent.headline} />
            </h1>
            <p>{heroContent.subline}</p>
            <div className="rs-hero-actions">
              <Link className="rs-btn rs-btn-green" href={heroContent.primary.href}>
                {heroContent.primary.label}
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link className="rs-btn rs-btn-outline" href={heroContent.secondary.href}>
                {heroContent.secondary.label}
              </Link>
            </div>
          </div>
        </section>

        <section aria-label="Quick links" className="rs-hub">
          {utilityCards.map(({ description, href, icon, title }) => {
            const Icon = hubIcons[icon]
            return (
              <Link className="rs-hub-card" href={href} key={title}>
                <span className="rs-hub-icon">
                  <Icon aria-hidden="true" size={24} />
                </span>
                <span className="rs-hub-title">{title}</span>
                <span className="rs-hub-desc">{description}</span>
              </Link>
            )
          })}
        </section>

        <StatsStrip stats={stats} />

        <LatestNews items={newsItems} />
        <RoundTwoSections
          events={events}
          eventsArePlaceholder={eventsArePlaceholder}
          executives={executives}
          executivesArePlaceholder={executivesArePlaceholder}
        />
      </div>
    </main>
  )
}