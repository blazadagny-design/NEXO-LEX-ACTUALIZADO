import { Landmark } from 'lucide-react'

export function InstitutionalFooter() {
  return (
    <footer className="border-t border-[#d4b46a]/20 bg-[#0b2419] px-6 py-5 text-[#a5c1af]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 text-center text-xs leading-relaxed sm:flex-row sm:justify-between sm:text-left">
        <p className="flex items-center gap-2 text-pretty">
          <Landmark aria-hidden className="size-4 shrink-0 text-[#d4b46a]" />
          Prototipo Académico conforme a la Ley de Gobierno Digital (D.L. N.° 1412), su Reglamento (D.S. N.° 029-2021-PCM) y la Ley de Lenguas Originarias (Ley N.° 29735)
        </p>
        <p className="shrink-0 text-[#7f9a88]">NexoLex · Información simulada para fines de demostración</p>
      </div>
    </footer>
  )
}
