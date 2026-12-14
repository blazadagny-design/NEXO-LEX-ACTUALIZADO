'use client'

import { useMemo, useState } from 'react'
import { Activity, BadgeCheck, Clock3, Download, Eye, FileCheck2, FileJson, FileSignature, Inbox, ListOrdered, Loader2, MailCheck, PenLine, ScanSearch, Send, ShieldCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { buildAudit, buildIndex, cueFor, masterHash, shortHash, totalFolios, type Action, type AuditEvent, type CaseFile } from '@/lib/case-data'
import { cardClass } from './case-summary'
import { CopyButton } from './copy-button'

interface Props {
  file: CaseFile
  labels: { historial: string; indice: string }
  onViewResolution: (action: Action) => void
}

const trigger = 'h-10 flex-none gap-2 rounded-md px-3 text-sm font-semibold text-slate-600 hover:text-[#0b2419] data-active:bg-white data-active:text-[#0b512d] data-active:shadow-sm sm:px-4 [&_svg]:size-4'

export function CaseRecordTabs({ file, labels, onViewResolution }: Props) {
  const index = useMemo(() => buildIndex(file), [file])
  const audit = useMemo(() => buildAudit(file), [file])
  const lastStamp = index.at(-1)?.stamp ?? file.inicio

  return (
    <Card className={`mt-6 overflow-hidden ${cardClass}`}>
      <Tabs defaultValue="historial" className="gap-0">
        <div className="border-b border-[#edf1ec] bg-[#f6f8f5] px-3 pt-3 sm:px-5">
          <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-lg bg-[#e7ede8] p-1">
            <TabsTrigger value="historial" className={trigger}><Clock3 aria-hidden /> {labels.historial}<Badge variant="secondary" className="bg-[#e1f1e7] text-[#165d37]">{file.actions.length}</Badge></TabsTrigger>
            <TabsTrigger value="indice" className={trigger}><ListOrdered aria-hidden /> {labels.indice} <span className="hidden font-normal text-slate-500 sm:inline">(Art. 43)</span></TabsTrigger>
            <TabsTrigger value="auditoria" className={trigger}><Activity aria-hidden /> Trazabilidad y Auditoría</TabsTrigger>
          </TabsList>
          <div className="h-3" />
        </div>

        <TabsContent value="historial" className="p-5 sm:p-7">
          <p className="mb-5 text-sm text-slate-600">Recorrido cronológico del expediente, desde su ingreso hasta su estado actual.</p>
          <ol className="flex flex-col">
            {file.actions.map((action, i) => <Milestone key={action.title} action={action} index={i} last={i === file.actions.length - 1} onView={() => onViewResolution(action)} />)}
          </ol>
        </TabsContent>

        <TabsContent value="indice" className="p-5 sm:p-7">
          <DigitalIndex file={file} index={index} lastStamp={lastStamp} />
        </TabsContent>

        <TabsContent value="auditoria" className="p-5 sm:p-7">
          <AuditLog events={audit} />
        </TabsContent>
      </Tabs>
    </Card>
  )
}

function Milestone({ action, index, last, onView }: { action: Action; index: number; last: boolean; onView: () => void }) {
  return (
    <li className="group relative flex gap-4 pb-6 last:pb-0 motion-safe:animate-[timeline-in_500ms_ease-out_both]" style={{ animationDelay: `${index * 70}ms` }}>
      <div className="relative flex w-9 shrink-0 justify-center">
        <div className="z-10 flex size-9 items-center justify-center rounded-full border-4 border-white bg-[#e1f1e7] text-xs font-bold text-[#0b512d] shadow-[0_0_0_1px_#b9d7c5] transition-colors group-hover:bg-[#b08b52] group-hover:text-white">{index + 1}</div>
        {!last && <div aria-hidden className="absolute top-9 h-full w-px bg-[#dbe4dc]" />}
      </div>
      <div className="-mt-1 min-w-0 flex-1 rounded-xl border border-transparent p-3 transition-colors group-hover:border-[#e3eae4] group-hover:bg-[#fafcfa]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-semibold text-[#0b2419]">{action.title}</p>
            <p className="mt-1 text-xs text-slate-600">{action.date} · {action.type}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">{action.detail}</p>
          </div>
          <Button variant="outline" size="sm" onClick={onView} className="shrink-0 border-[#b9d7c5] bg-[#f4f9f5] text-[#0b512d] hover:border-[#b08b52] hover:bg-[#fdf6e7] hover:text-[#8a6730]">
            <FileCheck2 data-icon="inline-start" /> <span className="hidden sm:inline">Ver resolución</span><span className="sm:hidden">PDF</span>
          </Button>
        </div>
        {action.sinoe && <SinoeReceipt notices={action.sinoe} />}
      </div>
    </li>
  )
}

function SinoeReceipt({ notices }: { notices: NonNullable<Action['sinoe']> }) {
  return (
    <div className="mt-4 rounded-lg border border-[#d4b46a]/50 bg-[#fdf9f0]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4b46a]/30 px-3 py-2">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#7a5a24]"><MailCheck aria-hidden className="size-4" /> Constancia de Casilla Única Electrónica (SINOE)</p>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8a6730]">Arts. 35 y 36 · D.S. N.° 029-2021-PCM</span>
      </div>
      <ul className="divide-y divide-[#d4b46a]/20">
        {notices.map((n) => (
          <li key={n.casilla} className="grid gap-2 px-3 py-2.5 text-xs sm:grid-cols-[1.2fr_1fr_1fr]">
            <div><p className="font-semibold text-[#1d2b23]">{n.destinatario}</p><p className="font-mono text-slate-600">{n.casilla}</p></div>
            <div className="flex items-start gap-1.5"><Inbox aria-hidden className="mt-0.5 size-3.5 shrink-0 text-[#8a6730]" /><div><p className="text-slate-600">Depósito en casilla</p><p className="font-medium text-[#1d2b23]">{n.deposito}</p></div></div>
            <div className="flex items-start gap-1.5"><BadgeCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-[#165d37]" /><div><p className="text-slate-600">Acuse de recibo</p><p className="font-medium text-[#165d37]">{n.acuse}</p></div></div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function DigitalIndex({ file, index, lastStamp }: { file: CaseFile; index: ReturnType<typeof buildIndex>; lastStamp: string }) {
  const [busy, setBusy] = useState<'pdf' | 'json' | null>(null)
  const signatureHash = masterHash(file)
  const [audit, setAudit] = useState<{ status: 'idle' | 'scanning' | 'done'; scanned: number; at: string }>({ status: 'idle', scanned: 0, at: '' })

  function runAudit() {
    setAudit({ status: 'scanning', scanned: 0, at: '' })
    index.forEach((_, i) => setTimeout(() => {
      const last = i === index.length - 1
      setAudit({ status: last ? 'done' : 'scanning', scanned: i + 1, at: last ? new Intl.DateTimeFormat('es-PE', { dateStyle: 'short', timeStyle: 'medium' }).format(new Date()) : '' })
    }, 160 * (i + 1)))
  }

  function saveBlob(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = name
    a.click()
    URL.revokeObjectURL(url)
  }

  function downloadJson() {
    setBusy('json')
    const payload = {
      tipo: 'Índice Digital del Expediente Electrónico',
      normativa: 'Art. 43 D.S. N.° 029-2021-PCM',
      expediente: file.code, cue: cueFor(file), totalFolios: totalFolios(file),
      ultimaActualizacion: lastStamp, firma: { tipo: 'Firma digital IOFE - Indecopi', hashMaestroSha256: signatureHash },
      documentos: index.map((e) => ({ orden: e.order, documento: e.action.title, tipo: e.action.type, foliacion: `Folio ${e.folioFrom} - ${e.folioTo}`, incorporacion: e.stamp, sha256: e.hash, estado: 'Verificado' })),
    }
    saveBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), `indice-digital-${file.code}.json`)
    setBusy(null)
  }

  async function downloadPdf() {
    setBusy('pdf')
    try {
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF({ unit: 'pt', format: 'a4' })
      const x = 40
      let y = 50
      doc.setFont('helvetica', 'bold').setFontSize(10).text('PODER JUDICIAL DEL PERÚ · NEXOLEX', x, y)
      doc.setFontSize(15).text('Índice Digital del Expediente Electrónico', x, (y += 22))
      doc.setFont('helvetica', 'normal').setFontSize(9)
      ;[`Expediente: ${file.code}   CUE: ${cueFor(file)}`, `Total de folios: ${totalFolios(file)}   Última actualización: ${lastStamp}`, 'Firmado digitalmente (IOFE - Indecopi) · Art. 43 D.S. N.° 029-2021-PCM', `Hash Maestro SHA-256: ${signatureHash}`].forEach((line) => doc.text(line, x, (y += 15)))
      y += 20
      doc.setFont('helvetica', 'bold').text('N.°', x, y).text('Documento / Actuación', x + 30, y).text('Foliación', x + 230, y).text('Incorporación', x + 300, y).text('SHA-256', x + 410, y)
      doc.setFont('helvetica', 'normal')
      index.forEach((e) => {
        y += 18
        doc.text(e.order, x, y).text(e.action.title.slice(0, 38), x + 30, y).text(`${e.folioFrom}-${e.folioTo}`, x + 230, y).text(e.stamp, x + 300, y).text(shortHash(e.hash).replace('…', '...'), x + 410, y)
      })
      doc.setFontSize(8).text('Prototipo académico · Información simulada para fines de demostración', x, 800)
      doc.save(`indice-digital-${file.code}.pdf`)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 rounded-xl border border-[#b9d7c5] bg-[#f4f9f5] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#0b512d] text-[#f4dfac]"><FileSignature aria-hidden className="size-5" /></div>
          <div>
            <p className="font-semibold text-[#0b2419]">Índice Digital Firmado Digitalmente (IOFE - Indecopi)</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">Última actualización: <span className="font-medium text-[#1d2b23]">{lastStamp}</span> · {index.length} documentos · {totalFolios(file)} folios</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={runAudit} disabled={audit.status === 'scanning'} className="border-[#c5a880] bg-[#0b2419] text-[#f4dfac] hover:bg-[#123626] hover:text-[#f4dfac]">{audit.status === 'scanning' ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <ScanSearch data-icon="inline-start" />}Auditar Integridad SHA-256</Button>
          <Button size="sm" onClick={downloadPdf} disabled={busy !== null} className="bg-[#0b512d] text-white hover:bg-[#0e6b3c]">{busy === 'pdf' ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <Download data-icon="inline-start" />}Descargar .PDF</Button>
          <Button size="sm" variant="outline" onClick={downloadJson} disabled={busy !== null} className="border-[#b9d7c5] bg-white text-[#0b512d] hover:bg-[#f4f9f5]"><FileJson data-icon="inline-start" />.JSON</Button>
        </div>
      </div>

      {audit.status !== 'idle' && (
        <div role="status" className={`relative overflow-hidden rounded-xl border p-4 ${audit.status === 'done' ? 'border-[#1f9d5c]/40 bg-[#effaf3] shadow-[0_0_24px_-10px_rgba(31,157,92,0.6)] motion-safe:animate-[verify-pop_300ms_ease-out_both]' : 'border-[#c5a880]/50 bg-[#fdf9f0]'}`}>
          {audit.status === 'scanning' ? (
            <>
              <p className="flex items-center gap-2 text-sm font-semibold text-[#7a5a24]"><Loader2 aria-hidden className="size-4 animate-spin" />Recalculando huellas SHA-256 · Folio {audit.scanned} de {index.length} documentos</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#ead59c]/50"><div className="h-full rounded-full bg-gradient-to-r from-[#0b512d] to-[#c5a880] transition-[width] duration-150" style={{ width: `${(audit.scanned / index.length) * 100}%` }} /></div>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#165d37]"><ShieldCheck aria-hidden className="size-5" />100% Íntegro e Inalterable (Art. 42 D.S. 029-2021-PCM)</p>
              <p className="text-xs text-slate-600">{index.length} de {index.length} documentos · {totalFolios(file)} folios coinciden con su hash · <span className="font-mono">{audit.at}</span></p>
            </div>
          )}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-[#e3eae4]">
        <table className="w-full min-w-[760px] text-left text-sm">
          <caption className="sr-only">Índice digital del expediente {file.code}</caption>
          <thead className="bg-[#f6f8f5] text-[11px] uppercase tracking-wider text-slate-600">
            <tr>{['N.° Orden', 'Documento / Actuación', 'Foliación Digital', 'Fecha y hora de incorporación', 'Huella Digital SHA-256', 'Estado'].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-[#edf1ec]">
            {index.map((e, i) => (
              <tr key={e.order} className={`transition-colors duration-300 hover:bg-[#fafcfa] ${audit.status === 'scanning' && i === audit.scanned ? 'bg-[#fdf6e7]' : ''}`}>
                <td className="px-4 py-3 font-mono font-semibold text-[#0b512d]">{e.order}</td>
                <td className="px-4 py-3"><p className="font-medium text-[#1d2b23]">{e.action.title}</p><p className="text-xs text-slate-600">{e.action.type}</p></td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">Folio {e.folioFrom} - {e.folioTo}</td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-700">{e.stamp}</td>
                <td className="px-4 py-3"><div className="flex items-center gap-2"><code className="rounded bg-[#f6f8f5] px-1.5 py-0.5 font-mono text-xs text-[#1d2b23]" title={e.hash}>{shortHash(e.hash)}</code><CopyButton value={e.hash} /></div></td>
                <td className="px-4 py-3"><span className="inline-flex items-center gap-1 rounded-full border border-[#b9d7c5] bg-[#effaf3] px-2 py-0.5 text-xs font-semibold text-[#165d37]"><ShieldCheck aria-hidden className="size-3.5" />Verificado</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const eventIcon: Record<AuditEvent['event'], React.ReactNode> = {
  'Registró': <PenLine className="size-3.5" />,
  'Firmó digitalmente': <FileSignature className="size-3.5" />,
  'Notificó': <Send className="size-3.5" />,
  'Visualizó': <Eye className="size-3.5" />,
}

const eventTone: Record<AuditEvent['event'], string> = {
  'Registró': 'bg-[#e1f1e7] text-[#165d37]',
  'Firmó digitalmente': 'bg-[#0b512d] text-[#f4dfac]',
  'Notificó': 'bg-[#fdf3dc] text-[#7a5a24]',
  'Visualizó': 'bg-[#eef1f4] text-slate-700',
}

function AuditLog({ events }: { events: AuditEvent[] }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-slate-600">Registro cronológico e inalterable de eventos del sistema · Art. 41 D.S. N.° 029-2021-PCM</p>
      <ol className="flex flex-col divide-y divide-[#edf1ec] rounded-xl border border-[#e3eae4]">
        {events.map((e, i) => (
          <li key={i} className="grid gap-2 px-4 py-3 text-sm sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-4">
            <p className="font-mono text-xs text-slate-600">{e.stamp}</p>
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${eventTone[e.event]}`}>{eventIcon[e.event]}{e.event}</span>
                <span className="font-medium text-[#1d2b23]">{e.actor}</span>
                <span className="text-xs text-slate-600">· {e.role}</span>
              </p>
              <p className="mt-1 truncate text-xs text-slate-600">{e.piece}</p>
            </div>
            <div className="flex gap-3 text-xs text-slate-600 sm:flex-col sm:items-end sm:gap-0.5">
              <span className="font-mono">IP {e.ip}</span>
              <span className="font-medium text-[#0b512d]">{e.module}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
