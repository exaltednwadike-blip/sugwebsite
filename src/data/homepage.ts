export type NewsCategory = 'Academic' | 'Welfare' | 'Sports' | 'Union Press'

export interface HomepageNewsItem {
  category: string
  categorySlug: string | null
  date: string
  headline: string
  author: string
  slug: string | null
  excerpt: string
  imageUrl: string | null
  /** CSS object-position from the image's focal point */
  imagePosition?: string
}

export interface HomepageNewsFilter {
  label: string
  slug: string
}

export const siteNavigation = [
  { label: 'Home', href: '/' },
  { label: 'News', href: '/news' },
  { label: 'Memos', href: '/memos' },
  { label: 'Events', href: '/events' },
  { label: 'Officials', href: '/officials' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
] as const

export const heroContent = {
  headline: 'Together for a Greater UNEC',
  subline: 'Your Student Union. Your Voice. Our Priority.',
  primary: { label: 'Latest news', href: '/news' },
  secondary: { label: 'Contact the SUG', href: '/contact' },
  image: '/images/hero-unec-gate-road.jpg',
  imageAlt: 'The University of Nigeria, Enugu Campus main gate seen from the road under a wide sky',
  /** Licence CC BY-SA 4.0 requires this credit to stay visible. */
  imageCredit: {
    label: 'Photo: Tech.Felix, CC BY-SA 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:University_of_Nigeria_Enugu.jpg',
  },
} as const

export const utilityCards = [
  { title: 'Memos', description: 'View official memos', href: '/memos', icon: 'memos' },
  {
    title: 'Resources',
    description: 'Access useful resources',
    href: '/resources',
    icon: 'resources',
  },
  { title: 'Lost & Found', description: 'Find or report items', href: '/lost-found', icon: 'lost' },
  {
    title: 'Anonymous Welfare',
    description: 'Share concerns safely',
    href: '/welfare',
    icon: 'welfare',
  },
] as const
