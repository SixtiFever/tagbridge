import { useEffect, useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { buildDeepLink } from './deepLink'
import { InvalidLink } from './InvalidLink'

export function DebateBridge() {
  const { taglineId: rawTaglineId } = useParams<{ taglineId: string }>()
  const [searchParams] = useSearchParams()

  const taglineId = rawTaglineId?.trim() ?? ''
  const takeId = useMemo(() => {
    const v = searchParams.get('takeId')
    if (!v) return undefined
    const t = v.trim()
    return t.length > 0 ? t : undefined
  }, [searchParams])

  const deepLink = useMemo(() => {
    if (!taglineId) return null
    return buildDeepLink(taglineId, takeId)
  }, [taglineId, takeId])

  useEffect(() => {
    if (!taglineId || !deepLink) return
    document.title = 'Open in Tagapp'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Open this debate in the Tagapp mobile app.',
      )
    }
  }, [taglineId, deepLink])

  if (!taglineId || !deepLink) {
    return <InvalidLink />
  }

  return (
    <main className="bridge">
      <h1 className="bridge__headline">Open this debate in Tagapp</h1>
      <a className="bridge__cta" href={deepLink}>
        Open in app
      </a>
      <p className="bridge__hint">
        If the app does not open, copy this link and paste it in your browser
        address bar:
      </p>
      <code className="bridge__deeplink" translate="no">
        {deepLink}
      </code>
    </main>
  )
}
