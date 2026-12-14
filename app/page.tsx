'use client'

import { FormEvent, useEffect, useMemo, useState } from 'react'
import { AlertCircle, Clock3, Landmark, Loader2, Scale, Search, Upload } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Assistant } from '@/components/nexolex/assistant'
import { CaseParties } from '@/components/nexolex/case-parties'
import { CaseRecordTabs } from '@/components/nexolex/case-record-tabs'
import { CaseSummary, cardClass } from '@/components/nexolex/case-summary'
import { FONT_STEPS, GovBar } from '@/components/nexolex/gov-bar'
import { InstitutionalFooter } from '@/components/nexolex/institutional-footer'
import { Landing } from '@/components/nexolex/landing'
import { MesaPartes } from '@/components/nexolex/mesa-partes'
import { PideHub } from '@/components/nexolex/pide-hub'
import { ProcessStepper } from '@/components/nexolex/process-stepper'
import { ResolutionDialog } from '@/components/nexolex/resolution-dialog'
import { initialCases, type Action, type CaseFile } from '@/lib/case-data'
import { translate, type Lang, type TKey } from '@/lib/i18n'

const mainTab = 'h-11 flex-none rounded-lg px-4 text-sm font-semibold text-[#2f4a3a] hover:bg-white/70 data-active:bg-[#0b512d] data-active:text-white data-active:shadow-[0_4px_12px_rgba(11,81,45,0.25)] sm:px-6'

export default function Page() {
  const [mounted, setMounted] = useState(false)
  const [cases, setCases] = useState(initialCases)
  const [search, setSearch] = useState('00123-2026')
  const [selected, setSelected] = useState<CaseFile | null>(initialCases[0])
  const [loading, setLoading] = useState(false)
  const [pdfAction, setPdfAction] = useState<Action | null>(null)
  const [showPortal, setShowPortal] = useState(false)
  const [activeTab, setActiveTab] = useState('consulta')
  const [loginAt, setLoginAt] = useState('')
  const [lang, setLang] = useState<Lang>('es')
  const [fontStep, setFontStep] = useState(1)
  const [highContrast, setHighContrast] = useState(false)
  const t = (key: TKey) => translate(lang, key)

  useEffect(() => {
    setLoginAt(new Intl.DateTimeFormat('es-PE', { dateStyle: 'full', timeStyle: 'medium' }).format(new Date()))
    setMounted(true)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.style.fontSize = `${FONT_STEPS[fontStep]}%`
    root.classList.toggle('high-contrast', highContrast)
  }, [lang, fontStep, highContrast])

  function searchCase(event?: FormEvent) {
    event?.preventDefault(); setLoading(true)
    setTimeout(() => { setSelected(cases.find((item) => item.code.toLowerCase() === search.trim().toLowerCase()) ?? null); setLoading(false) }, 650)
  }

  function registerCase(file: CaseFile) {
    setCases((current) => [file, ...current]); setSearch(file.code)
  }

  const statusTone = useMemo(() => selected?.etapa.includes('Resuelto') ? 'bg-[#e8f1ed] text-[#246044] border-[#b9d7c5]' : 'bg-[#fff6df] text-[#7a5a24] border-[#ead59c]', [selected])

  if (!mounted) return null

  const govBar = <GovBar lang={lang} onLangChange={setLang} fontStep={fontStep} onFontStepChange={setFontStep} highContrast={highContrast} onHighContrastChange={setHighContrast} />

  if (!showPortal) return (
    <main className="flex min-h-screen flex-col bg-[#080d0b] text-[#eef5e8]">
      {govBar}
      <Landing heroTitle={t('heroTitle')} search={search} onSearchChange={setSearch} onEnter={() => setShowPortal(true)} onConsult={() => { setShowPortal(true); setActiveTab('consulta') }} />
      <InstitutionalFooter />
    </main>
  )

  return (
    <main className="legaltech-surface flex min-h-screen flex-col text-[#1d2b23]">
      {govBar}
      <header className="bg-[#0b2419] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <button type="button" onClick={() => setShowPortal(false)} className="flex items-center gap-3 text-left transition-opacity hover:opacity-85" aria-label="Volver al inicio">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[#c5a880] text-[#0b2419]"><Landmark aria-hidden /></div>
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e4c987]">Poder Judicial del Perú</p><p className="text-sm font-medium">Consulta de Expedientes Electrónicos</p></div>
          </button>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-2"><Badge className="hidden border-white/20 bg-white/10 font-normal text-white sm:inline-flex">Entorno Académico</Badge><Button type="button" size="sm" onClick={() => setActiveTab('mesa')} className="bg-[#c5a880] text-[#0b2419] hover:bg-[#d8bd91]"><Upload data-icon="inline-start" />Subir expediente</Button></div>
            <span className="hidden items-center gap-1 text-[11px] text-[#cfe3d3] sm:flex [&_svg]:size-3"><Clock3 aria-hidden /> Ingreso: {loginAt || 'Registrando sesión...'}</span>
          </div>
        </div>
      </header>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(String(v))} className="flex-1 gap-0">
        <div className="sticky top-0 z-30 border-b border-[#0b512d]/10 bg-white/60 shadow-[0_8px_24px_-16px_rgba(11,36,25,0.35)] backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-2 sm:px-8">
            <TabsList className="h-auto gap-1.5 rounded-xl bg-[#e7ede8] p-1">
              <TabsTrigger value="consulta" className={mainTab}>{t('consulta')}</TabsTrigger>
              <TabsTrigger value="mesa" className={mainTab}>{t('mesa')}</TabsTrigger>
            </TabsList>
          </div>
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
          <TabsContent value="consulta" className="py-8">
            <div className="mb-7">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a6730]"><Scale aria-hidden className="size-4" /> Acceso público</p>
              <h1 className="text-balance text-3xl font-semibold tracking-tight text-[#0b2419] sm:text-4xl">{t('consulta')}</h1>
              <p className="mt-2 text-sm text-slate-600">Busca y revisa el estado de tus procesos judiciales en un solo lugar.</p>
            </div>

            <Card className={`mb-8 ${cardClass}`}>
              <CardContent className="p-5">
                <form onSubmit={searchCase} className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="flex-1"><Label htmlFor="search" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">Número de expediente</Label><div className="relative"><Search aria-hidden className="absolute left-3 top-3 size-5 text-slate-400" /><Input id="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Ej. 00123-2026" className="h-11 pl-10" /></div></div>
                  <Button type="submit" disabled={loading} className="h-11 bg-[#0b512d] px-6 text-white hover:bg-[#0e6b3c]">{loading ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <Search data-icon="inline-start" />} {t('consultar')}</Button>
                </form>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600"><span>Prueba con:</span>{cases.slice(0, 2).map((item) => <button key={item.code} onClick={() => { setSearch(item.code); setSelected(item) }} className="font-semibold text-[#0b512d] hover:underline">{item.code}</button>)}</div>
              </CardContent>
            </Card>

            {selected ? <>
              <div className="mb-4 flex items-center justify-between"><div><h2 className="text-lg font-semibold text-[#0b2419]">Detalle del expediente</h2><p className="text-sm text-slate-600">Información pública disponible</p></div><Badge className={statusTone}>{selected.etapa}</Badge></div>
              <ProcessStepper file={selected} />
              <div className="grid gap-5 lg:grid-cols-2">
                <CaseSummary file={selected} title={t('resumen')} />
                <CaseParties key={selected.code} file={selected} title={t('partes')} />
              </div>
              <PideHub key={`pide-${selected.code}`} file={selected} />
              <CaseRecordTabs key={`tabs-${selected.code}`} file={selected} labels={{ historial: t('historial'), indice: t('indice') }} onViewResolution={setPdfAction} />
            </> : (
              <Card className="border-dashed border-[#c9d6cc] bg-white"><CardContent className="flex flex-col items-center gap-3 py-16 text-center"><AlertCircle aria-hidden className="text-[#b08b52]" /><h3 className="font-semibold text-[#0b2419]">No encontramos ese expediente</h3><p className="max-w-md text-sm text-slate-600">Verifica el número ingresado. Puedes probar con 00123-2026 o 05542-2025.</p></CardContent></Card>
            )}
          </TabsContent>

          <TabsContent value="mesa" className="py-8">
            <MesaPartes title={t('mesa')} onRegister={registerCase} />
          </TabsContent>
        </div>
      </Tabs>

      <InstitutionalFooter />
      <Assistant />
      <ResolutionDialog action={pdfAction} file={selected} onClose={() => setPdfAction(null)} />
    </main>
  )
}
