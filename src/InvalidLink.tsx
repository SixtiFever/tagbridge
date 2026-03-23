import { useEffect } from 'react'

export function InvalidLink() {
  useEffect(() => {
    document.title = 'Invalid link · Tagapp'
  }, [])

  return (
    <main className="bridge">
      <p className="bridge__invalid">Invalid link</p>
    </main>
  )
}
