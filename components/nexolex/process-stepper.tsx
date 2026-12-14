import { Check } from 'lucide-react'
import type { CaseFile } from '@/lib/case-data'
import { cardClass } from './case-summary'

const STAGES: { label: string; match: RegExp }[] = [
  { label: 'Demanda', match: /demanda presentada|ingreso/i },
  { label: 'Admisión', match: /admisorio|admisi|asignación/i },
  { label: 'Saneamiento', match: /saneamiento|contestación/i },
  { label: 'Pruebas', match: /probatorio|controvertidos|informe oral/i },
  { label: 'Vista de Causa', match: /vista de la causa|proyecto de resolución/i },
  { label: 'Resolución Final', match: /sentencia/i },
]

function currentStage(file: CaseFile) {
  if (/resuelto|sentenciado/i.test(file.etapa)) return STAGES.length
  let reached = 0
  file.actions.forEach((action) => {
    if (/pendiente/i.test(action.date)) return
    STAGES.forEach((stage, i) => { if (stage.match.test(action.title)) reached = Math.max(reached, i) })
  })
  return reached
}

export function ProcessStepper({ file }: { file: CaseFile }) {
  const active = currentStage(file)
  const progress = Math.min(active, STAGES.length - 1) / (STAGES.length - 1)
  const done = active >= STAGES.length

  return (
    <section aria-label="Progreso procesal del expediente" className={`mb-5 rounded-xl border p-5 sm:p-6 ${cardClass}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a6730]">Progreso procesal</p>
        <p className="text-xs text-slate-600">
          {done ? 'Proceso concluido' : <>Etapa actual: <span className="font-semibold text-[#0b512d]">{STAGES[active].label}</span></>}
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        <ol className="relative flex min-w-[560px] justify-between">
          <div aria-hidden className="absolute inset-x-[8.33%] top-4 h-0.5 rounded-full bg-[#dbe4dc]" />
          <div aria-hidden className="absolute left-[8.33%] top-4 h-0.5 rounded-full bg-gradient-to-r from-[#0b512d] to-[#c5a880] shadow-[0_0_10px_rgba(16,140,80,0.5)] transition-[width] duration-700" style={{ width: `calc(${progress} * 83.34%)` }} />
          {STAGES.map((stage, i) => {
            const state = i < active || done ? 'done' : i === active ? 'current' : 'todo'
            return (
              <li key={stage.label} aria-current={state === 'current' ? 'step' : undefined} className="relative z-10 flex flex-1 flex-col items-center gap-2 text-center">
                <span className={
                  state === 'done' ? 'flex size-8 items-center justify-center rounded-full bg-[#0b512d] text-[#f4dfac] shadow-[0_0_12px_rgba(16,140,80,0.45)]'
                    : state === 'current' ? 'flex size-8 items-center justify-center rounded-full border-2 border-[#c5a880] bg-[#0b2419] text-xs font-bold text-[#f4dfac] motion-safe:animate-[stage-pulse_1.8s_ease-out_infinite]'
                      : 'flex size-8 items-center justify-center rounded-full border border-[#c9d6cc] bg-white text-xs font-semibold text-slate-500'
                }>
                  {state === 'done' ? <Check aria-hidden className="size-4" /> : i + 1}
                </span>
                <span className={`text-xs leading-tight ${state === 'todo' ? 'text-slate-500' : 'font-semibold text-[#0b2419]'}`}>{stage.label}</span>
                <span className="sr-only">{state === 'done' ? '(completada)' : state === 'current' ? '(en curso)' : '(pendiente)'}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
