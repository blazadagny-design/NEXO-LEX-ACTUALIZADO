'use client'

import { FileText, ShieldCheck } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { csvFor, cueFor, fakeSha256, shortHash, type Action, type CaseFile } from '@/lib/case-data'

export function ResolutionDialog({ action, file, onClose }: { action: Action | null; file: CaseFile | null; onClose: () => void }) {
  const csv = action && file ? csvFor(file, action) : ''
  const sealedAt = action?.stamp ?? action?.date ?? ''
  const juez = file?.juez ?? 'Juez a cargo (por asignar)'
  const especialista = file?.especialista ?? 'Especialista Legal (por asignar)'

  return (
    <Dialog open={!!action} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#0b2419]"><FileText aria-hidden className="size-5 text-[#b08b52]" /> {action?.title}</DialogTitle>
          <DialogDescription>Documento digital · Expediente {file?.code}</DialogDescription>
        </DialogHeader>

        {action && file && (
          <article className="rounded-md border border-[#dbe4dc] bg-[#fdfdfb] shadow-inner">
            <header className="border-b-2 border-[#b08b52] px-6 py-4 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0b512d]">Poder Judicial del Perú</p>
              <p className="mt-1 text-[11px] text-slate-600">{file.juzgado} · Distrito Judicial de {file.distrito}</p>
            </header>
            <div className="px-6 py-5 font-serif text-sm leading-7 text-slate-800">
              <div className="mb-4 grid gap-1 font-sans text-xs text-slate-600 sm:grid-cols-2">
                <p><span className="font-semibold text-[#1d2b23]">Expediente:</span> {file.code}</p>
                <p><span className="font-semibold text-[#1d2b23]">CUE:</span> {cueFor(file)}</p>
                <p><span className="font-semibold text-[#1d2b23]">Materia:</span> {file.materia}</p>
                <p><span className="font-semibold text-[#1d2b23]">Pieza:</span> {action.type}</p>
              </div>
              <p className="text-center font-sans font-semibold tracking-wide">RESOLUCIÓN JUDICIAL</p>
              <p className="mt-4">VISTOS: El escrito presentado en el expediente {file.code}; y, CONSIDERANDO: Que, conforme a las normas procesales vigentes, corresponde emitir el pronunciamiento respectivo.</p>
              <p className="mt-3">SE RESUELVE: Tener presente lo actuado y continuar el trámite conforme a su estado. Notifíquese a las partes procesales.</p>
            </div>

            <div className="grid gap-4 border-t border-dashed border-[#dbe4dc] px-6 py-5 font-sans sm:grid-cols-[1fr_auto]">
              <div className="rounded-lg border border-[#b9d7c5] bg-[#effaf3] p-4 text-xs leading-relaxed text-[#285c40]">
                <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#165d37]"><ShieldCheck aria-hidden className="size-4" /> Sello de Firma Digital (IOFE / DNIe) · Art. 22</p>
                <dl className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                  <Row label="Firmado por (Juez)" value={juez} />
                  <Row label="Especialista Legal" value={especialista} />
                  <Row label="Autoridad certificadora" value="ECERNEP · RENIEC (acreditada IOFE - Indecopi)" />
                  <Row label="Sellado de tiempo" value={`${sealedAt} (UTC-5) · TSA acreditada`} />
                  <Row label="Huella SHA-256" value={shortHash(fakeSha256(`${file.code}${action.title}`))} mono />
                  <Row label="Código Seguro de Verificación" value={csv} mono />
                </dl>
                <p className="mt-3 border-t border-[#b9d7c5] pt-2 text-[11px] text-[#3d6b51]">Firma digital verificada · Documento íntegro y válido</p>
              </div>
              <figure className="flex flex-col items-center justify-center gap-2 rounded-lg border border-[#dbe4dc] bg-white p-3">
                <QRCodeSVG value={`https://nexolex.pj.gob.pe/verificar?csv=${csv}&exp=${file.code}`} size={112} fgColor="#0b2419" level="M" aria-label={`Código QR de verificación ${csv}`} />
                <figcaption className="max-w-32 text-center text-[10px] leading-snug text-slate-600">Escanee para validar la representación imprimible</figcaption>
              </figure>
            </div>
          </article>
        )}
      </DialogContent>
    </Dialog>
  )
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#3d6b51]">{label}</dt>
      <dd className={`break-words font-medium text-[#0b2419] ${mono ? 'font-mono' : ''}`}>{value}</dd>
    </div>
  )
}
