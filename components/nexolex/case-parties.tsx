'use client'

import { useState } from 'react'
import { Loader2, ScanFace, UserRound } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import type { CaseFile } from '@/lib/case-data'
import { cardClass } from './case-summary'

export function CaseParties({ file, title }: { file: CaseFile; title: string }) {
  const [faceScan, setFaceScan] = useState<string | null>(null)
  const scan = (who: string) => { setFaceScan(who); setTimeout(() => setFaceScan(null), 1800) }

  return (
    <Card className={cardClass}>
      <CardHeader className="border-b border-[#edf1ec] pb-4">
        <CardTitle className="flex items-center gap-2 text-base text-[#0b2419]"><UserRound aria-hidden className="size-5 text-[#b08b52]" /> {title}</CardTitle>
        <CardDescription>Personas que intervienen en el proceso</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-5">
        <Party label="Demandante / Agraviado" name={file.demandante} tone="green" scanned={faceScan === 'demandante'} onScan={() => scan('demandante')} />
        <Separator />
        <Party label="Demandado / Imputado" name={file.demandado} tone="gold" scanned={faceScan === 'demandado'} onScan={() => scan('demandado')} />
      </CardContent>
    </Card>
  )
}

function Party({ label, name, tone, scanned, onScan }: { label: string; name: string; tone: 'green' | 'gold'; scanned: boolean; onScan: () => void }) {
  const green = tone === 'green'
  return (
    <div className={`rounded-lg border p-3 ${green ? 'border-[#d5e6da] bg-[#f4f9f5]' : 'border-[#eadcc0] bg-[#fdf9f0]'}`}>
      <div className="flex items-start gap-3">
        <div className={`relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border ${green ? 'border-[#a9cdb6] bg-[#e1f1e7] text-[#0b512d]' : 'border-[#d9bd83] bg-[#fff1cc] text-[#8a6730]'}`}>
          {scanned ? <span className="absolute inset-x-0 top-0 h-0.5 animate-pulse bg-[#0b512d] shadow-[0_0_8px_#0b512d]" /> : <UserRound aria-hidden className="size-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</p>
          <p className="mt-1 truncate font-medium text-[#1d2b23]">{name}</p>
          <button type="button" onClick={onScan} className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b512d] transition-colors hover:text-[#8a6730] [&_svg]:size-3.5">
            {scanned ? <><Loader2 className="animate-spin" /> Analizando rostro...</> : <><ScanFace /> Simular escaneo RENIEC</>}
          </button>
        </div>
      </div>
      {scanned && <p className="mt-3 rounded-md border border-[#b9d7c5] bg-[#edf7f0] px-3 py-2 text-xs font-medium text-[#246044]">Coincidencia facial simulada · identidad validada para demostración</p>}
    </div>
  )
}
