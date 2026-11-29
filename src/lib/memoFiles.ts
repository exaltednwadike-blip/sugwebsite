/** File types a memo can be uploaded as. SVG is left out because it can carry scripts. */
export const MEMO_FILE_TYPES: Record<string, string> = {
  'application/pdf': '.pdf',
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
}

export function isMemoFileType(mimeType: string | null | undefined): boolean {
  return Boolean(mimeType && mimeType in MEMO_FILE_TYPES)
}

export function isMemoImage(mimeType: string | null | undefined): boolean {
  return isMemoFileType(mimeType) && mimeType !== 'application/pdf'
}
