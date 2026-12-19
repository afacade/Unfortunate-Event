'use client'
import { Button } from '@payloadcms/ui'
import { useState } from 'react'

export function ImportButton() {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')
  const [message, setMessage] = useState('')

  async function run() {
    setState('busy')
    setMessage('Importing… this takes a few seconds.')
    const res = await fetch('/api/import-legacy', { method: 'POST', credentials: 'include' })
    const json = await res.json().catch(() => ({ message: 'Import failed.' }))
    setMessage(json.message)
    setState(res.ok ? 'done' : 'idle')
    if (res.ok) setTimeout(() => location.reload(), 1500)
  }

  return (
    <div>
      <Button onClick={run} disabled={state !== 'idle'} buttonStyle="primary">
        Import content from the old site
      </Button>
      {message && <p style={{ marginTop: 10 }}>{message}</p>}
    </div>
  )
}
