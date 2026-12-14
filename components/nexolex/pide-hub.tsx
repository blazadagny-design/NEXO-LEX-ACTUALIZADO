'use client'

import { useState } from 'react'
import { Building2, CheckCircle2, Fingerprint, Inbox, Loader2, Network, RefreshCw, ScrollText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { CaseFile } from '@/lib/case-data'
import { cardClass } from './case-summary'

type Status = 'idle' | 'checking' | 'verified'

function sources(file: CaseFile) {
  const company = [file.demandante, file.demandado].find((n) => /SAC|S\.A\.|EIRL|SRL|Banco/i.test(n)) ?? file.demandado
  return [
    { id: 'reniec', name: 'RENIEC', icon: Fingerprint, detail: 'Identidad y biometría facial/dactilar verificada.' },
    { id: 'sunat', name: 'SUNAT', icon: Building2, detail: `Consulta RUC y estado Activo / Habido de personas jurídicas (${company}).` },
    { id: 'sunarp', name: 'SUNARP', icon: ScrollText, detail: 'Vigencia de poder y partidas registrales verificadas automáticamente.' },
    { id: 'sinoe', name: 'SINOE / PJ', icon: Inbox, detail: 'Casilla Única Electrónica vinculada y operativa.' },
  ]
}

export function PideHub({ file }: { file: CaseFile }) {
  const [status, setStatus] = useState<Status>('verified')
  const [checked, setChecked] = useState(4)
  const [syncedAt, setSyncedAt] = useState(() => new Intl.DateTimeFormat('es-PE', { timeStyle: 'medium' }).format(new Date()))
  const list = sources(file)

  function runScan() {
    setStatus('checking'); setChecked(0)
    list.forEach((_, i) => setTimeout(() => {
      setChecked(i + 1)
      if (i === list.length - 1) { setStatus('verified'); setSyncedAt(new Intl.DateTimeFormat('es-PE', { timeStyle: 'medium' }).format(new Date())) }
    }, 550 * (i + 1)))
  }

  return (
    <section aria-labelledby="pide-title" className={`relative mt-5 overflow-hidden rounded-xl border p-5 sm:p-6 ${cardClass}`}>
      {status === 'checking' && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden"><div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#c5a880] to-transparent motion-safe:animate-[sweep_1.1s_linear_infinite]" /></div>}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#0b2419] text-[#e4c987] shadow-[0_0_20px_-4px_rgba(16,140,80,0.6)]"><Network aria-hidden /></div>
          <div>
            <h3 id="pide-title" className="text-pretty font-semibold text-[#0b2419]">Interoperabilidad Estatal en Tiempo Real (PIDE - Art. 26 D.L. N.° 1412)</h3>
            <p className="mt-1.5 inline-flex rounded-full border border-[#c5a880]/50 bg-[#fdf6e7] px-2.5 py-0.5 text-xs font-medium text-[#7a5a24]">Principio de Una Sola Vez: datos obtenidos automáticamente sin carga al ciudadano</p>
          </div>
        </div>
        <Button type="button" onClick={runScan} disabled={status === 'checking'} className="shrink-0 bg-[#0b512d] text-white hover:bg-[#0e6b3c]">
          {status === 'checking' ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <RefreshCw data-icon="inline-start" />}
          {status === 'checking' ? `Consultando PIDE… ${checked}/${list.length}` : 'Consultar PIDE nuevamente'}
        </Button>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((source, i) => {
          const synced = status === 'verified' || i < checked
          const Icon = source.icon
          return (
            <li key={source.id} className="group relative flex flex-col gap-3 rounded-xl border border-[#0b512d]/15 bg-white/60 p-4 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#c5a880]/60 hover:shadow-[0_0_24px_-8px_rgba(16,140,80,0.45)]">
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-[#e1f1e7] text-[#0b512d] transition-colors group-hover:bg-[#0b512d] group-hover:text-[#f4dfac]"><Icon aria-hidden className="size-4" /></span>
                {synced ? (
                  <span key={`ok-${status}`} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#165d37] motion-safe:animate-[verify-pop_300ms_ease-out_both]">
                    <span aria-hidden className="size-2 rounded-full bg-[#1f9d5c] shadow-[0_0_8px_#1f9d5c] motion-safe:animate-[live-dot_1.6s_ease-in-out_infinite]" />Sincronizado PIDE
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500"><Loader2 aria-hidden className="size-3 animate-spin" />Consultando</span>
                )}
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-[#0b2419]">{source.name}{synced && <CheckCircle2 aria-hidden className="size-3.5 text-[#1f9d5c]" />}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{source.detail}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <p role="status" className="mt-4 text-xs text-slate-600">
        {status === 'checking' ? 'Escaneando entidades conectadas a la Plataforma Nacional de Interoperabilidad…' : <>4 de 4 entidades sincronizadas · Última consulta: <span className="font-mono">{syncedAt}</span></>}
      </p>
    </section>
  )
}
