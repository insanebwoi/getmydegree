import { useCallback, useEffect, useState } from 'react'
import type { Course } from '../data/site'
import type { ModelContext } from '../webmcp'
import { ApplyDialog } from './ApplyDialog'

/**
 * Tools for an AI assistant working in the visitor's own browser (WebMCP, a
 * W3C community draft). Chrome puts the API on `document`; earlier versions,
 * and several checkers, use `navigator`. Browsers with neither download
 * nothing more.
 */
export function AgentTools() {
  const [enquiry, setEnquiry] = useState<{ course?: Course } | null>(null)
  const close = useCallback(() => setEnquiry(null), [])

  useEffect(() => {
    const context =
      (document as { modelContext?: ModelContext }).modelContext ??
      (navigator as { modelContext?: ModelContext }).modelContext
    if (!context?.registerTool) return
    const controller = new AbortController()
    import('../webmcp')
      .then(({ registerTools }) =>
        registerTools(context, (course) => setEnquiry({ course }), controller.signal),
      )
      // An extra for assistants: a failure here must not reach the page.
      .catch(() => undefined)
    return () => controller.abort()
  }, [])

  return enquiry && <ApplyDialog course={enquiry.course} onClose={close} />
}
