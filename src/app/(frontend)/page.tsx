import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { Homepage } from '@/components/SUG/Homepage'
import type { HomepageStat } from '@/components/SUG/StatsStrip'
import {
  getPlaceholderEvents,
  placeholderExecutives,
  type HomepageEvent,
  type HomepageExecutive,
} from '@/data/homepageRoundTwo'
import { latestNews, type HomepageNewsItem } from '@/data/homepage'
import { getPhotoUrl } from '@/utilities/photoUrl'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

const TOP_OFFICES = ['president', 'vice_president', 'speaker'] as const

/** Public counts shown in the homepage stats strip. Access rules decide what counts as public. */
const STAT_SOURCES = [
  { collection: 'posts', label: 'News stories', href: '/news' },
  { collection: 'memos', label: 'Official memos', href: '/memos' },
  { collection: 'events', label: 'Events hosted', href: '/events' },
  { collection: 'resources', label: 'Resources shared', href: '/resources' },
] as const

function topRank(office: string | null | undefined): number {
  const index = TOP_OFFICES.findIndex((o) => o === office)
  return index === -1 ? 99 : index
}

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })
  const now = new Date().toISOString()
  const [eventResult, executiveResult, postsResult, ...counts] = await Promise.all([
    payload.find({
      collection: 'events',
      depth: 1,
      draft: false,
      limit: 3,
      overrideAccess: false,
      sort: 'startsAt',
      where: { startsAt: { greater_than_equal: now } },
    }),
    payload.find({
      collection: 'exco-members',
      depth: 1,
      limit: 20,
      overrideAccess: false,
      where: {
        and: [{ isCurrent: { equals: true } }, { office: { in: [...TOP_OFFICES] } }],
      },
    }),
    payload.find({
      collection: 'posts',
      depth: 1,
      draft: false,
      limit: 3,
      overrideAccess: false,
      sort: '-publishedAt',
      where: { _status: { equals: 'published' } },
    }),
    ...STAT_SOURCES.map(({ collection }) =>
      payload
        .count({ collection, overrideAccess: false })
        .then((r) => r.totalDocs)
        .catch((err: unknown) => {
          payload.logger.error({ err }, `Homepage stats: could not count ${collection}`)
          return 0
        }),
    ),
  ])

  const stats: HomepageStat[] = STAT_SOURCES.map(({ label, href }, i) => ({
    label,
    href,
    value: counts[i] ?? 0,
  })).filter((s) => s.value > 0)

  const eventItems: HomepageEvent[] = eventResult.docs.map((event) => ({
    title: event.title,
    startsAt: event.startsAt,
    venue: event.venue ?? '',
    eventType: event.eventType ?? 'general',
  }))

  const seen = new Set<string>()
  const executiveItems: HomepageExecutive[] = [...executiveResult.docs]
    .sort((a, b) => topRank(a.office) - topRank(b.office))
    .filter((member) => {
      const key = member.office ?? ''
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map((executive) => {
      const photo = typeof executive.photo === 'object' && executive.photo ? executive.photo : null
      return {
        id: executive.id,
        fullName: executive.fullName,
        position: executive.position ?? '',
        photoUrl: photo?.url ? getPhotoUrl(photo, 'portrait') : null,
      }
    })

  const newsItems: HomepageNewsItem[] = postsResult.docs.map((post) => {
    const category = post.categories?.find((item) => typeof item === 'object')
    return {
      category: typeof category === 'object' ? category.title : 'Union Press',
      categorySlug: typeof category === 'object' ? category.slug : null,
      date: new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      headline: post.title,
      author: post.populatedAuthors?.[0]?.name || 'SUG Press Team',
      slug: post.slug,
      excerpt: post.meta?.description ?? '',
      imageUrl:
        post.heroImage && typeof post.heroImage === 'object' ? (post.heroImage.url ?? null) : null,
    }
  })
  const fallbackNewsItems: HomepageNewsItem[] = latestNews.map((item) => ({
    ...item,
    categorySlug: item.category.toLowerCase().replace(/\s+/g, '-'),
    slug: null,
    imageUrl: null,
  }))

  return (
    <Homepage
      events={eventItems.length > 0 ? eventItems : getPlaceholderEvents()}
      eventsArePlaceholder={eventItems.length === 0}
      executives={executiveItems.length > 0 ? executiveItems : placeholderExecutives}
      executivesArePlaceholder={executiveItems.length === 0}
      newsItems={newsItems.length > 0 ? newsItems : fallbackNewsItems}
      stats={stats}
    />
  )
}

export const metadata: Metadata = {
  title: 'Student Union Government | University of Nigeria, Enugu Campus',
  description:
    'News, updates, resources and support from the Student Union Government of the University of Nigeria, Enugu Campus.',
}