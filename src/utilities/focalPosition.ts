import type { Media } from '@/payload-types'

type FocalMedia = Pick<Media, 'focalX' | 'focalY' | 'width' | 'height'>

/**
 * CSS object-position for an image cropped into a wide box (news cards, thumbnails).
 * Uses the focal point set in the admin. When none was set (Payload stores 50/50),
 * tall photos are anchored near the top so people's heads are not cut off.
 */
export function focalPosition(media: FocalMedia | null | undefined): string {
  if (!media) return '50% 50%'
  const x = media.focalX ?? 50
  const y = media.focalY ?? 50
  const isDefault = x === 50 && y === 50
  const isTall = (media.height ?? 0) > (media.width ?? 0) * 0.8
  if (isDefault && isTall) return '50% 22%'
  return `${x}% ${y}%`
}
