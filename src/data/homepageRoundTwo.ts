export interface HomepageEvent {
  title: string
  startsAt: string
  venue: string
  eventType: 'meeting' | 'town_hall' | 'cultural' | 'sports' | 'academic' | 'general'
}

export interface HomepageExecutive {
  id?: number
  fullName: string
  position: string
  photoUrl: string | null
}
