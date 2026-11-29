export const EXECUTIVE_OFFICES = [
  { value: 'president', label: 'President' },
  { value: 'vice_president', label: 'Vice President' },
  { value: 'general_secretary', label: 'General Secretary' },
  { value: 'financial_secretary', label: 'Financial Secretary' },
  { value: 'treasurer', label: 'Treasurer' },
  { value: 'director_games', label: 'Director of Games' },
  { value: 'director_welfare', label: 'Director of Welfare' },
  { value: 'director_transport', label: 'Director of Transport' },
  { value: 'pro', label: 'PRO' },
  { value: 'assistant_secretary_general', label: 'Assistant Secretary General' },
] as const

export const HOUSE_OFFICES = [
  { value: 'speaker', label: 'Speaker' },
  { value: 'deputy_speaker', label: 'Deputy Speaker' },
  { value: 'clerk', label: 'Clerk' },
  { value: 'house_member', label: 'House Member' },
] as const

export const JUDICIARY_OFFICES = [
  { value: 'chief_judge', label: 'Chief Judge' },
  { value: 'deputy_chief_judge', label: 'Deputy Chief Judge' },
  { value: 'registrar', label: 'Registrar' },
  { value: 'judiciary_member', label: 'Judge' },
] as const

export const ALL_OFFICES = [...EXECUTIVE_OFFICES, ...HOUSE_OFFICES, ...JUDICIARY_OFFICES]

/** Offices where the admin types the position title themselves. */
export const MEMBER_OFFICES: readonly string[] = ['house_member', 'judiciary_member']

export function officeLabel(value: string): string {
  return ALL_OFFICES.find((o) => o.value === value)?.label ?? value
}

export function isHouseOffice(value: string | null | undefined): boolean {
  return HOUSE_OFFICES.some((o) => o.value === value)
}

export function isJudiciaryOffice(value: string | null | undefined): boolean {
  return JUDICIARY_OFFICES.some((o) => o.value === value)
}

export function officeRank(value: string | null | undefined): number {
  const index = ALL_OFFICES.findIndex((o) => o.value === value)
  return index === -1 ? 999 : index
}
