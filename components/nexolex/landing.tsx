import { ArrowRight, CheckCircle2, Landmark, Search, ShieldCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface LandingProps {
  heroTitle: string
  search: string
  onSearchChange: (value: string) => void
  onEnter: () => void
  onConsult: () => void
}

export function Landing({ heroTitle, search, onSearchChange, onEnter, onConsult }: LandingProps) {
  return (
    <section className="grid flex-1 lg:grid-cols-[1.08fr_0.92fr]">
      <div className="group relative min-h-[58vh] overflow-hidden bg-[#0b1511] lg:min-h-0">
        <img src="/nexolex-calm-hero.png" alt="Ilustración institucional de la justicia y la balanza" className="absolute inset-0 size-full object-cover object-left saturate-[0.82] contrast-[0.95] transition duration-700 ease-out group-hover:scale-[1.035] group-hover:saturate-100" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#07100c]/95 via-[#16271c]/55 to-[#a4c76b]/20" />
        <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(205,230,170,0.11)_1px,transparent_1px),linear-gradient(90deg,rgba(205,230,170,0.11)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,transparent,black_35%,transparent)] motion-safe:animate-[grid-drift_18s_linear_infinite]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4b46a]/80 to-transparent motion-safe:animate-[scan-line_5s_ease-in-out_infinite]" />
        <div className="relative flex h-full flex-col justify-between p-7 sm:p-10 lg:p-14">
          <div className="flex items-center gap-3 text-white"><div className="flex size-11 items-center justify-center rounded-xl bg-[#d4b46a] text-[#173b2b] shadow-lg"><Landmark /></div><div><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e4c987]">NexoLex</p><p className="text-sm text-white/80">Sistema Judicial Digital</p></div></div>
          <div className="mt-20 max-w-xl">
            <Badge className="mb-5 border-[#d4b46a]/50 bg-[#d4b46a]/15 text-[#f4dfac]">Plataforma institucional de consulta</Badge>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">{heroTitle}</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/80 sm:text-lg">Consulta expedientes, revisa actuaciones y sigue cada etapa del proceso desde un solo lugar.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={onEnter} size="lg" className="bg-[#d4b46a] text-[#173b2b] shadow-xl hover:bg-[#e6ca86]"><Search data-icon="inline-start" />Ingresar al sistema<ArrowRight data-icon="inline-end" /></Button>
              <Button variant="outline" size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white" onClick={onEnter}>Conocer NexoLex</Button>
            </div>
          </div>
          <div className="mt-14 flex flex-wrap gap-5 text-xs text-white/75"><span className="flex items-center gap-2"><ShieldCheck className="text-[#d4b46a]" />Información protegida</span><span className="flex items-center gap-2"><CheckCircle2 className="text-[#9ad2b4]" />Experiencia accesible</span></div>
        </div>
      </div>
      <div className="relative flex items-center justify-center overflow-hidden bg-[#101912] p-5 sm:p-10 lg:p-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(164,199,107,0.16),transparent_42%)]" />
        <Card className="relative w-full max-w-xl border-[#405a43] bg-[#18251b]/95 text-[#edf5e7] shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <CardHeader className="border-b border-[#344a37] pb-5 text-center"><div className="mb-4 flex justify-center"><div className="flex size-12 items-center justify-center rounded-xl bg-[#e1f1e7] text-[#167044]"><Search /></div></div><CardTitle className="text-2xl text-[#eef5e8]">Búsqueda de expedientes</CardTitle><CardDescription className="text-[#a7b9a3]">Consulta pública, rápida y segura</CardDescription></CardHeader>
          <CardContent className="pt-6">
            <div className="mb-5 rounded-lg border border-[#9bdcba] bg-[#effaf3] p-4 text-center text-sm leading-6 text-[#285c40]"><p className="font-semibold text-[#165d37]">COMUNICADO</p><p className="mt-1">Consulta el estado de tus procesos y revisa las actuaciones disponibles en NexoLex.</p></div>
            <div className="mb-5 grid grid-cols-2 overflow-hidden rounded-lg border border-[#c8d8ce] text-center text-sm font-semibold"><button type="button" className="bg-white px-4 py-3 text-[#175b38]">Por filtros</button><button type="button" onClick={onEnter} className="bg-[#0b512d] px-4 py-3 text-white">Por código</button></div>
            <Label htmlFor="landing-search" className="mb-2 block text-sm font-semibold text-[#cfe3d3]">Código del expediente</Label>
            <div className="flex gap-2"><Input id="landing-search" value={search} onChange={(e) => onSearchChange(e.target.value)} className="h-11 border-[#b7cfc0]" placeholder="Ej. 00123-2026" /><Button type="button" onClick={onConsult} className="h-11 shrink-0 bg-[#0b512d] px-5 hover:bg-[#0e6b3c]"><Search data-icon="inline-start" />Consultar</Button></div>
            <p className="mt-4 text-center text-xs text-[#9fb2a5]">También puedes ingresar al sistema para subir un expediente en PDF.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
