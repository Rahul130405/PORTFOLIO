'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function RefreshRedirectHandler() {
  const router = useRouter()
  const initialMountRef = useRef(true)

  useEffect(() => {
    // Only evaluate on the very first mount of the application (initial load or full reload)
    if (!initialMountRef.current) return
    initialMountRef.current = false

    try {
      // Check if the current page load was triggered by a browser reload/refresh
      const navEntries = typeof window !== 'undefined' && window.performance?.getEntriesByType?.('navigation')
      const isReload =
        navEntries && navEntries.length > 0
          ? (navEntries[0] as PerformanceNavigationTiming).type === 'reload'
          : (window.performance as any)?.navigation?.type === 1

      // If reloaded on any internal route other than homepage, redirect to homepage
      if (isReload && window.location.pathname !== '/') {
        try {
          router.replace('/')
        } catch {
          window.location.replace('/')
        }
      }
    } catch {
      // Silently ignore if performance API is unavailable
    }
  }, [router])

  return null
}
