import { CalendarDays, Clock3, FileStack, FileText, Hash, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cueFor, masterHash, totalFolios, type CaseFile } from '@/lib/case-data'
import { CopyButton } from './copy-button'

export const cardClass = 'border-[#0b512d]/15 bg-white/75 text-[#1d2b23] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_2px_rgba(11,36,25,0.05),0_18px_40px_-18px_rgba(11,36,25,0.30)] transition-[border-color,box-shadow] duration-300 hover:border-[#c5a880]/60 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_0_0_1px_rgba(197,168,128,0.25),0_0_28px_-6px_rgba(16,140,80,0.25),0_24px_48px_-18px_rgba(11,36,25,0.38)]'

export function CaseSummary({ file, title }: { file: CaseFile; title: string }) {
  const hash = masterHash(file)
  return (
    <Card className={cardClass}>
      <CardHeader className="border-b border-[#edf1ec] pb-4">
        <CardTitle className="flex items-center gap-2 text-base text-[#0b2419]"><FileText aria-hidden className="size-5 text-[#b08b52]" /> {title}</CardTitle>
        <CardDescription>Metadatos mínimos · Art. 40 D.S. N.° 029-2021-PCM</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5 pt-5 text-sm">
        <div className="rounded-lg border border-[#e3eae4] bg-[#f6f8f5] p-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs text-slate-600">Número de expediente</p>
              <p className="mt-0.5 text-xl font-semibold tracking-tight text-[#0b512d]">{file.code}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">Código Único de Expediente (CUE)</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-[#0b2419]">{cueFor(file)}</p>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-5 gap-y-4">
          <Info label="Juzgado" value={file.juzgado} />
          <Info label="Distrito Judicial" value={file.distrito} />
          <Info label="Materia" value={file.materia} />
          <Info label="Fecha de inicio" value={file.inicio} icon={<CalendarDays className="size-4" />} />
          <Info label="Apertura (sellado de tiempo)" value={file.apertura ?? `${file.inicio} · registro en curso`} icon={<Clock3 className="size-4" />} />
          <Info label="Total de folios digitales" value={`${totalFolios(file)} folios electrónicos`} icon={<FileStack className="size-4" />} />
        </dl>

        <div className="rounded-lg border border-[#b9d7c5] bg-[#effaf3] p-3">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#165d37]"><ShieldCheck aria-hidden className="size-4" /> Estado de integridad: Verificado</p>
            <CopyButton value={hash} label="Copiar Hash Maestro SHA-256" />
          </div>
          <p className="mt-2 flex items-start gap-1.5 break-all font-mono text-[11px] leading-5 text-[#285c40]">
            <Hash aria-hidden className="mt-0.5 size-3.5 shrink-0" /><span><span className="font-sans font-semibold">Hash Maestro SHA-256: </span>{hash}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function Info({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-slate-600">{label}</dt>
      <dd className="mt-1 flex items-center gap-1.5 font-medium leading-snug text-[#1d2b23]">{icon && <span aria-hidden className="text-[#b08b52]">{icon}</span>}{value}</dd>
    </div>
  )
}
