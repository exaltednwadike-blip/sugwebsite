export type EmergencyContactCategory =
  'security' | 'medical' | 'welfare' | 'student-affairs' | 'other'

export interface EmergencyContactSummary {
  id: string
  name: string
  category: EmergencyContactCategory
  phone: string
  altPhone: string | null
  phoneHref: string
  altPhoneHref: string | null
  description: string
  availability: string
}

export const emergencyContactCategories: readonly {
  value: EmergencyContactCategory
  label: string
}[] = [
  { value: 'security', label: 'Security' },
  { value: 'medical', label: 'Medical' },
  { value: 'welfare', label: 'Welfare' },
  { value: 'student-affairs', label: 'Student Affairs' },
  { value: 'other', label: 'Other' },
]

export function getPhoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}
