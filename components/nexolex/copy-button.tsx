'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyButton({ value, label = 'Copiar hash' }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const area = document.createElement('textarea')
      area.value = value
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copiado' : label}
      title={copied ? 'Copiado' : label}
      className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-[#d5dfd7] bg-white text-[#0b512d] transition-colors hover:border-[#b08b52] hover:text-[#8a6730] [&_svg]:size-3.5"
    >
      {copied ? <Check /> : <Copy />}
      <span aria-live="polite" className="sr-only">{copied ? 'Copiado al portapapeles' : ''}</span>
    </button>
  )
}
