import Script from 'next/script'
import React from 'react'

/**
 * The SUG design is light only. The template used to follow the visitor's dark-mode setting,
 * which turned article and form text pale grey on the white SUG background.
 */
export const InitTheme: React.FC = () => {
  return (
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script
      dangerouslySetInnerHTML={{
        __html: `document.documentElement.setAttribute('data-theme', 'light');`,
      }}
      id="theme-script"
      strategy="beforeInteractive"
    />
  )
}
