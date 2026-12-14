'use client'

import { FormEvent, useState } from 'react'
import { CheckCircle2, FileCheck2, FileText, Hash, Loader2, Paperclip, Printer, ShieldCheck, Stamp, Upload } from 'lucide-react'
import { CopyButton } from './copy-button'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { CaseFile } from '@/lib/case-data'
import { cardClass } from './case-summary'

interface Cargo { tramite: string; hash: string; expediente: string; presentante: string; juzgado: string; documento: string; sello: string; selloLocal: string }

async function sha256Hex(blob: Blob) {
  const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer())
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

const emptyForm = { code: '', materia: '', juzgado: '', distrito: '', demandante: '', demandado: '' }
const fields: [keyof typeof emptyForm, string, string][] = [['code', 'Número de Expediente', 'Ej. 07891-2026'], ['juzgado', 'Órgano Jurisdiccional / Juzgado', 'Nombre del juzgado'], ['distrito', 'Distrito Judicial', 'Ej. Lima'], ['demandante', 'Demandante', 'Nombre completo o razón social'], ['demandado', 'Demandado', 'Nombre completo o razón social']]

export function MesaPartes({ title, onRegister }: { title: string; onRegister: (file: CaseFile) => void }) {
  const [form, setForm] = useState(emptyForm)
  const [notice, setNotice] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const [cargo, setCargo] = useState<Cargo | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function registerCase(event: FormEvent) {
    event.preventDefault()
    if (Object.values(form).some((value) => !value.trim())) { setNotice('Completa todos los campos para continuar.'); return }
    if (uploadedFile && uploadedFile.type !== 'application/pdf') { setNotice('Solo puedes adjuntar archivos en formato PDF.'); return }
    if (uploadedFile && uploadedFile.size > 10 * 1024 * 1024) { setNotice('El PDF no puede superar los 10 MB.'); return }
    setSubmitting(true)
    const now = new Date()
    const hash = await sha256Hex(uploadedFile ?? new Blob([JSON.stringify({ ...form, at: now.toISOString() })]))
    const tramite = `MPV-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${hash.slice(0, 6).toUpperCase()}`
    setCargo({ tramite, hash, expediente: form.code, presentante: form.demandante, juzgado: form.juzgado, documento: uploadedFile?.name ?? 'Formulario de ingreso (sin adjunto)', sello: now.toISOString(), selloLocal: new Intl.DateTimeFormat('es-PE', { dateStyle: 'full', timeStyle: 'medium' }).format(now) })
    setSubmitting(false)
    const ingreso = new Intl.DateTimeFormat('es-PE', { dateStyle: 'medium', timeStyle: 'short' }).format(now)
    const stamp = `${new Intl.DateTimeFormat('es-PE').format(now)} · ${new Intl.DateTimeFormat('es-PE', { timeStyle: 'medium' }).format(now)}`
    onRegister({ ...form, etapa: 'En Calificación', inicio: new Intl.DateTimeFormat('es-PE').format(now), apertura: stamp, actions: [
      { title: 'Ingreso y firma digital', date: ingreso, type: 'Constancia de recepción', stamp, pages: uploadedFile ? Math.max(1, Math.round(uploadedFile.size / 60000)) : 1, detail: uploadedFile ? `El expediente fue recibido con el archivo ${uploadedFile.name}.` : 'El expediente fue recibido correctamente por la Mesa de Partes Virtual.' },
      { title: 'Validación de documentación', date: 'Pendiente de revisión', type: 'Control formal', pages: 1, detail: 'Se verificará la legibilidad, integridad y correspondencia de los documentos adjuntos.' },
      { title: 'Asignación de órgano jurisdiccional', date: 'Pendiente de asignación', type: 'Actuación administrativa', pages: 1, detail: 'El sistema derivará la solicitud al órgano jurisdiccional competente.' },
    ] })
    setNotice(`Expediente ${form.code} ingresado correctamente.`)
    setForm(emptyForm)
  }

  return (
    <>
      <div className="mb-7">
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a6730]"><FileText aria-hidden className="size-4" /> Trámite digital</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-[#0b2419] sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">Registra un nuevo expediente y firma digitalmente tu solicitud.</p>
      </div>
      <Card className={`mx-auto max-w-3xl ${cardClass}`}>
        <CardHeader><CardTitle className="text-[#0b2419]">Ingreso de nuevo expediente</CardTitle><CardDescription>Completa la información del proceso. Los campos marcados son obligatorios.</CardDescription></CardHeader>
        <CardContent>
          <div className="mb-6 rounded-xl border-2 border-dashed border-[#b9d7c5] bg-[#f6f8f5] p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4"><div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#e1f1e7] text-[#0b512d]"><Upload aria-hidden /></div><div><p className="text-base font-semibold text-[#0b2419]">Sube tu expediente en PDF</p><p className="mt-1 text-xs leading-5 text-slate-600">Selecciona el archivo desde tu equipo. Solo PDF, máximo 10 MB.</p></div></div>
              <label htmlFor="upload-pdf" className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-[#0b512d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0e6b3c]">{uploadedFile ? 'Cambiar archivo PDF' : 'Elegir archivo PDF'}</label>
              <input id="upload-pdf" type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(event) => { const file = event.target.files?.[0] ?? null; setUploadedFile(file); setNotice(file ? `Archivo listo: ${file.name}` : '') }} />
            </div>
            {uploadedFile && <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#b9d7c5] bg-[#edf7f0] p-3 text-xs font-medium text-[#246044]"><FileCheck2 aria-hidden className="size-4" /> <span><strong>Archivo seleccionado:</strong> {uploadedFile.name} · {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</span></div>}
          </div>
          <form onSubmit={registerCase} className="grid gap-5 sm:grid-cols-2">
            {fields.map(([key, label, placeholder]) => <div key={key}><Label htmlFor={key} className="mb-2 block text-xs font-semibold text-slate-700">{label}</Label><Input id={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} /></div>)}
            <div><Label className="mb-2 block text-xs font-semibold text-slate-700">Materia / Especialidad</Label><Select value={form.materia} onValueChange={(value) => setForm({ ...form, materia: String(value ?? '') })}><SelectTrigger className="w-full"><SelectValue placeholder="Selecciona una materia" /></SelectTrigger><SelectContent>{['Civil', 'Familia', 'Laboral', 'Penal', 'Alimentos'].map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select></div>
            <div className="sm:col-span-2"><Label htmlFor="expediente-file" className="mb-2 block text-xs font-semibold text-slate-700">Documento principal <span className="font-normal text-slate-500">(opcional)</span></Label><label htmlFor="expediente-file" className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-[#c9d6cc] bg-[#fafcfa] p-4 transition-colors hover:border-[#0b512d] hover:bg-[#f4f9f5]"><span className="flex min-w-0 items-center gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#e1f1e7] text-[#0b512d]"><Paperclip aria-hidden className="size-4" /></span><span className="min-w-0"><span className="block truncate text-sm font-medium text-[#1d2b23]">{uploadedFile ? uploadedFile.name : 'Sube tu expediente o escrito'}</span><span className="block text-xs text-slate-600">PDF, DOCX o imágenes · máximo 10 MB</span></span></span><span className="shrink-0 rounded-md border border-[#c9d6cc] bg-white px-3 py-2 text-xs font-semibold text-[#0b512d]">Elegir archivo</span></label><input id="expediente-file" type="file" accept=".pdf,.doc,.docx,image/*" className="sr-only" onChange={(event) => setUploadedFile(event.target.files?.[0] ?? null)} /></div>
            <div className="flex items-end sm:col-span-2"><Button type="submit" disabled={submitting} className="h-11 w-full bg-[#0b512d] text-white hover:bg-[#0e6b3c]">{submitting ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <ShieldCheck data-icon="inline-start" />} Ingresar y firmar digitalmente</Button></div>
            {notice && <div role="status" className="flex items-center gap-2 rounded-lg bg-[#edf7f0] p-3 text-sm text-[#246044] sm:col-span-2"><CheckCircle2 aria-hidden className="size-4" /> {notice}</div>}
          </form>
        </CardContent>
      </Card>
      {cargo && <CargoRecepcion cargo={cargo} onClose={() => setCargo(null)} />}
    </>
  )
}

function CargoRecepcion({ cargo, onClose }: { cargo: Cargo; onClose: () => void }) {
  const rows: [string, string, boolean?][] = [
    ['Código de trámite', cargo.tramite, true],
    ['Expediente', cargo.expediente],
    ['Presentante', cargo.presentante],
    ['Órgano destinatario', cargo.juzgado],
    ['Documento recibido', cargo.documento],
    ['Sellado de tiempo', `${cargo.selloLocal} · ${cargo.sello}`],
  ]
  return (
    <section aria-labelledby="cargo-title" className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-xl border border-[#c5a880]/60 bg-white/80 shadow-[0_0_0_1px_rgba(197,168,128,0.2),0_24px_48px_-20px_rgba(11,36,25,0.4)] backdrop-blur-xl motion-safe:animate-[verify-pop_350ms_ease-out_both]">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0b2419] px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-[#c5a880] text-[#0b2419]"><Stamp aria-hidden className="size-5" /></span>
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e4c987]">Mesa de Partes Virtual · Poder Judicial del Perú</p><h2 id="cargo-title" className="font-semibold">Cargo de Recepción Electrónica</h2></div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1f9d5c]/50 bg-[#1f9d5c]/15 px-2.5 py-1 text-xs font-semibold text-[#9fe0bb]"><span aria-hidden className="size-2 rounded-full bg-[#1f9d5c] shadow-[0_0_8px_#1f9d5c]" />Recibido</span>
      </div>
      <dl className="grid gap-x-6 gap-y-4 p-5 text-sm sm:grid-cols-2">
        {rows.map(([label, value, mono]) => <div key={label} className="min-w-0"><dt className="text-xs text-slate-600">{label}</dt><dd className={`mt-1 break-words font-medium text-[#1d2b23] ${mono ? 'font-mono text-[#0b512d]' : ''}`}>{value}</dd></div>)}
        <div className="rounded-lg border border-[#b9d7c5] bg-[#effaf3] p-3 sm:col-span-2">
          <div className="flex items-center justify-between gap-3"><dt className="flex items-center gap-1.5 text-xs font-semibold text-[#165d37]"><Hash aria-hidden className="size-3.5" />Hash SHA-256 del documento</dt><CopyButton value={cargo.hash} label="Copiar hash" /></div>
          <dd className="mt-2 break-all font-mono text-[11px] leading-5 text-[#285c40]">{cargo.hash}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#edf1ec] px-5 py-3">
        <p className="text-xs text-slate-600">Constancia generada automáticamente · Prototipo académico</p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => window.print()} className="border-[#b9d7c5] bg-white text-[#0b512d] hover:bg-[#f4f9f5]"><Printer data-icon="inline-start" />Imprimir cargo</Button>
          <Button size="sm" variant="ghost" onClick={onClose} className="text-slate-600">Cerrar</Button>
        </div>
      </div>
    </section>
  )
}
