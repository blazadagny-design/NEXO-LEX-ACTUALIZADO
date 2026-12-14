'use client'

import { useState } from 'react'
import { ChevronRight, X } from 'lucide-react'

const quickAnswers: Record<string, string> = {
  '¿Cómo leer el código de expediente?': 'El código se compone de un número correlativo, seguido del año de ingreso. Por ejemplo, 00123-2026 corresponde al expediente número 123, iniciado en 2026.',
  '¿Qué significa “En Calificación”?': 'Indica que el juzgado está revisando los requisitos formales de la demanda antes de decidir si la admite a trámite.',
  '¿Cómo presento un escrito?': 'Utiliza la Mesa de Partes Virtual para registrar los datos del expediente y adjuntar tus documentos en formato PDF.',
}

export function Assistant() {
  const [open, setOpen] = useState(false)
  const [reply, setReply] = useState('')

  return (
    <>
      <button aria-label="Abrir asistente académico" aria-expanded={open} onClick={() => setOpen(!open)} className="fixed bottom-5 right-5 z-30 flex size-16 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#0b2419] shadow-[0_10px_30px_rgba(11,36,25,0.28)] transition-transform hover:-translate-y-1"><img src="/nexolex-robot-avatar.png" alt="Avatar robótico del asistente NexoLex" className="size-full object-cover" /></button>
      {open && (
        <div className="fixed bottom-24 right-5 z-30 w-[min(calc(100vw-2rem),360px)] overflow-hidden rounded-xl border border-[#dbe4dc] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0b512d] p-4 text-white">
            <div className="flex items-center gap-2"><div className="size-10 overflow-hidden rounded-full border-2 border-[#c5a880] bg-[#0b2419]"><img src="/nexolex-robot-avatar.png" alt="Avatar del asistente NexoLex" className="size-full object-cover" /></div><div><p className="text-sm font-semibold">Asistente NexoLex AI</p><p className="text-[11px] text-[#cfe3d3]">Orientación académica</p></div></div>
            <button aria-label="Cerrar asistente" onClick={() => setOpen(false)}><X /></button>
          </div>
          <div className="flex flex-col gap-3 p-4">
            <div className="rounded-lg bg-[#f6f8f5] p-3 text-sm text-slate-700">Hola. Puedo ayudarte a comprender conceptos del Expediente Judicial Electrónico.</div>
            {reply && <div aria-live="polite" className="rounded-lg border border-[#dbe4dc] p-3 text-sm text-[#0b2419]">{reply}</div>}
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Preguntas frecuentes</p>
            {Object.keys(quickAnswers).map((q) => <button key={q} onClick={() => setReply(quickAnswers[q])} className="flex items-center justify-between rounded-lg border border-[#dbe4dc] p-3 text-left text-xs text-[#0b512d] hover:bg-[#f4f9f5]">{q}<ChevronRight className="size-4" /></button>)}
          </div>
        </div>
      )}
    </>
  )
}
