'use client'

import { Contrast, Languages } from 'lucide-react'
import { languages, type Lang } from '@/lib/i18n'

export const FONT_STEPS = [87.5, 100, 112.5, 125, 137.5]

interface GovBarProps {
  lang: Lang
  onLangChange: (lang: Lang) => void
  fontStep: number
  onFontStepChange: (step: number) => void
  highContrast: boolean
  onHighContrastChange: (value: boolean) => void
}

export function GovBar({ lang, onLangChange, fontStep, onFontStepChange, highContrast, onHighContrastChange }: GovBarProps) {
  const control = 'inline-flex h-8 items-center justify-center rounded-md px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b46a]'

  return (
    <div className="border-b border-[#d4b46a]/25 bg-[#061a10] text-[#dbe8dd]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div role="radiogroup" aria-label="Idioma de la interfaz" className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-0.5">
            <Languages aria-hidden className="mx-1.5 size-4 text-[#d4b46a]" />
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                role="radio"
                aria-checked={lang === item.code}
                onClick={() => onLangChange(item.code)}
                title={item.native}
                className={`${control} ${lang === item.code ? 'bg-[#d4b46a] text-[#0b2419]' : 'text-[#dbe8dd] hover:bg-white/10'}`}
              >
                <span className="sm:hidden">{item.label}</span>
                <span className="hidden sm:inline">{item.native}</span>
              </button>
            ))}
          </div>
          <span className="rounded-full border border-[#d4b46a]/40 bg-[#d4b46a]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#ecd59c]">
            Principio de Interculturalidad · Art. 5 D.L. N.° 1412
          </span>
        </div>

        <div className="flex items-center gap-2" aria-label="Controles de accesibilidad (Art. 5.f)">
          <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-[#9fb8a6] md:inline">Accesibilidad · Art. 5.f</span>
          <div className="flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/5 p-0.5">
            <button type="button" onClick={() => onFontStepChange(Math.max(0, fontStep - 1))} disabled={fontStep === 0} aria-label="Reducir tamaño de fuente" className={`${control} hover:bg-white/10 disabled:opacity-40`}>A-</button>
            <button type="button" onClick={() => onFontStepChange(Math.min(FONT_STEPS.length - 1, fontStep + 1))} disabled={fontStep === FONT_STEPS.length - 1} aria-label="Aumentar tamaño de fuente" className={`${control} text-sm hover:bg-white/10 disabled:opacity-40`}>A+</button>
          </div>
          <button
            type="button"
            aria-pressed={highContrast}
            onClick={() => onHighContrastChange(!highContrast)}
            className={`${control} gap-1.5 border ${highContrast ? 'border-[#ffd54a] bg-[#ffd54a] text-black' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
          >
            <Contrast aria-hidden className="size-3.5" />
            Alto contraste
          </button>
        </div>
      </div>
    </div>
  )
}
