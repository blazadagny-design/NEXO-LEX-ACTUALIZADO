export interface SinoeNotice {
  casilla: string
  deposito: string
  acuse: string
  destinatario: string
}

export interface Action {
  title: string
  date: string
  type: string
  detail: string
  stamp?: string
  pages?: number
  sinoe?: SinoeNotice[]
}

export interface CaseFile {
  code: string
  materia: string
  juzgado: string
  distrito: string
  demandante: string
  demandado: string
  etapa: string
  inicio: string
  cue?: string
  apertura?: string
  juez?: string
  especialista?: string
  actions: Action[]
}

export const initialCases: CaseFile[] = [
  {
    code: '00123-2026', materia: 'Obligación de Dar Suma de Dinero', juzgado: '01° Juzgado Civil Comercial - Lima', distrito: 'Lima', demandante: 'Banco Internacional del Perú', demandado: 'Constructora Del Pacífico SAC', etapa: 'En Trámite', inicio: '12/02/2026',
    cue: '00123-2026-0-1817-JR-CO-01', apertura: '12/02/2026 · 09:14:22 a. m.',
    juez: 'Dr. Ricardo Alfonso Mendoza Villanueva', especialista: 'Abg. Lucía Fernanda Paredes Ríos',
    actions: [
      { title: 'Demanda Presentada', date: '12 de febrero de 2026', type: 'Escrito', detail: 'Se presenta demanda de obligación de dar suma de dinero y se adjuntan los medios probatorios correspondientes.', stamp: '12/02/2026 · 09:14:22', pages: 12 },
      { title: 'Auto Admisorio', date: '18 de febrero de 2026', type: 'Resolución N.° 01', detail: 'Se admite a trámite la demanda interpuesta y se dispone correr traslado a la parte demandada.', stamp: '18/02/2026 · 11:02:47', pages: 3 },
      { title: 'Notificación', date: '24 de febrero de 2026', type: 'Cédula', detail: 'Se deja constancia de la notificación válida a la parte demandada en su domicilio procesal.', stamp: '24/02/2026 · 08:30:15', pages: 2, sinoe: [
        { destinatario: 'Constructora Del Pacífico SAC', casilla: 'Casilla N.° 104587', deposito: '24/02/2026 · 08:30:15 a. m.', acuse: '24/02/2026 · 10:47:39 a. m.' },
        { destinatario: 'Banco Internacional del Perú', casilla: 'Casilla N.° 087231', deposito: '24/02/2026 · 08:30:18 a. m.', acuse: '24/02/2026 · 09:05:02 a. m.' },
      ] },
      { title: 'Contestación de demanda', date: '10 de marzo de 2026', type: 'Escrito N.° 02', detail: 'La parte demandada presenta su contestación y ofrece nuevos medios probatorios para su evaluación.', stamp: '10/03/2026 · 16:41:08', pages: 6 },
      { title: 'Audiencia de saneamiento', date: '28 de marzo de 2026', type: 'Acta de audiencia', detail: 'Se verifica la validez de la relación procesal y se deja el expediente listo para la siguiente etapa.', stamp: '28/03/2026 · 10:15:00', pages: 4 },
      { title: 'Fijación de puntos controvertidos', date: '08 de abril de 2026', type: 'Resolución N.° 03', detail: 'El juzgado delimita los hechos que serán materia de probanza durante la etapa correspondiente.', stamp: '08/04/2026 · 12:20:31', pages: 3 },
      { title: 'Actuación de medios probatorios', date: '22 de abril de 2026', type: 'Acta procesal', detail: 'Se incorporan y revisan los documentos ofrecidos por las partes, dejando constancia de su recepción.', stamp: '22/04/2026 · 09:48:56', pages: 8 },
      { title: 'Informe oral solicitado', date: '06 de mayo de 2026', type: 'Escrito N.° 04', detail: 'La parte demandante solicita el uso de la palabra antes de la emisión del pronunciamiento final.', stamp: '06/05/2026 · 15:03:12', pages: 3 },
      { title: 'Vista de la causa', date: '20 de mayo de 2026', type: 'Acta de audiencia', detail: 'Se escucha a las partes procesales y el expediente queda expedito para resolver.', stamp: '20/05/2026 · 11:30:44', pages: 4 },
      { title: 'Proyecto de resolución', date: '03 de junio de 2026', type: 'Actuación interna', detail: 'Se deja constancia de la revisión integral del expediente y de sus actuaciones acumuladas.', stamp: '03/06/2026 · 17:12:05', pages: 3 },
    ],
  },
  {
    code: '05542-2025', materia: 'Alimentos', juzgado: '02° Juzgado de Paz Letrado - Puno', distrito: 'Puno', demandante: 'María Flores Condori', demandado: 'Juan Quispe Apaza', etapa: 'Resuelto / Sentenciado', inicio: '05/08/2025',
    cue: '05542-2025-0-2101-JP-FC-02', apertura: '05/08/2025 · 10:32:07 a. m.',
    juez: 'Dra. Rosa Elena Mamani Choque', especialista: 'Abg. Edwin Ticona Huanca',
    actions: [
      { title: 'Demanda Presentada', date: '05 de agosto de 2025', type: 'Escrito', detail: 'Se presenta demanda de alimentos a favor de la parte alimentista.', stamp: '05/08/2025 · 10:32:07', pages: 14 },
      { title: 'Sentencia', date: '22 de enero de 2026', type: 'Resolución N.° 08', detail: 'Se declara fundada en parte la demanda y se fija una pensión alimenticia mensual.', stamp: '22/01/2026 · 12:05:51', pages: 7, sinoe: [
        { destinatario: 'María Flores Condori', casilla: 'Casilla N.° 215663', deposito: '22/01/2026 · 12:40:10 p. m.', acuse: '22/01/2026 · 06:18:27 p. m.' },
        { destinatario: 'Juan Quispe Apaza', casilla: 'Casilla N.° 219004', deposito: '22/01/2026 · 12:40:13 p. m.', acuse: '23/01/2026 · 08:02:44 a. m.' },
      ] },
    ],
  },
]

export function fakeSha256(seed: string) {
  let h1 = 0x811c9dc5
  let h2 = 0x01000193
  let out = ''
  for (let round = 0; out.length < 64; round++) {
    for (let i = 0; i < seed.length; i++) {
      const c = seed.charCodeAt(i) + round * 31
      h1 = Math.imul(h1 ^ c, 16777619) >>> 0
      h2 = Math.imul(h2 + c, 2246822519) >>> 0
    }
    out += ((h1 ^ h2) >>> 0).toString(16).padStart(8, '0')
    h1 = (h1 + 0x9e3779b9) >>> 0
  }
  return out.slice(0, 64)
}

export const shortHash = (hash: string) => `${hash.slice(0, 8)}…${hash.slice(-6)}`

export interface IndexEntry {
  order: string
  action: Action
  folioFrom: number
  folioTo: number
  stamp: string
  hash: string
}

export function buildIndex(file: CaseFile): IndexEntry[] {
  let folio = 1
  return file.actions.map((action, i) => {
    const pages = action.pages ?? 2
    const entry = {
      order: String(i + 1).padStart(3, '0'),
      action,
      folioFrom: folio,
      folioTo: folio + pages - 1,
      stamp: action.stamp ?? action.date,
      hash: fakeSha256(`${file.code}-${i}-${action.title}`),
    }
    folio += pages
    return entry
  })
}

export const totalFolios = (file: CaseFile) => file.actions.reduce((sum, a) => sum + (a.pages ?? 2), 0)
export const masterHash = (file: CaseFile) => fakeSha256(`${file.code}|${file.actions.map((a) => a.title).join('|')}`)
export const cueFor = (file: CaseFile) => file.cue ?? `${file.code}-0-1801-JR-${file.materia.slice(0, 2).toUpperCase()}-01`
export const csvFor = (file: CaseFile, action: Action) => `PJ-${fakeSha256(`${file.code}${action.title}`).slice(0, 4).toUpperCase()}-${fakeSha256(action.detail).slice(0, 4).toUpperCase()}-${fakeSha256(action.type).slice(0, 4).toUpperCase()}`

export interface AuditEvent {
  stamp: string
  actor: string
  role: string
  event: 'Registró' | 'Firmó digitalmente' | 'Notificó' | 'Visualizó'
  piece: string
  ip: string
  module: string
}

const ip = (seed: string) => {
  const h = fakeSha256(seed)
  return `10.${parseInt(h.slice(0, 2), 16)}.${parseInt(h.slice(2, 4), 16)}.${parseInt(h.slice(4, 6), 16)}`
}

export function buildAudit(file: CaseFile): AuditEvent[] {
  const juez = file.juez ?? 'Juez a cargo (por asignar)'
  const especialista = file.especialista ?? 'Especialista Legal (por asignar)'
  const events: AuditEvent[] = []
  file.actions.forEach((action, i) => {
    const stamp = action.stamp ?? action.date
    const isResolution = /Resolución|Acta/.test(action.type)
    const isParty = /Escrito/.test(action.type)
    events.push({ stamp, actor: isParty ? (i === 3 ? file.demandado : file.demandante) : especialista, role: isParty ? 'Parte procesal' : 'Especialista Legal', event: 'Registró', piece: `${action.type} · ${action.title}`, ip: ip(`${file.code}r${i}`), module: isParty ? 'Mesa de Partes Virtual' : 'SIJ · Despacho judicial' })
    if (isResolution) events.push({ stamp, actor: juez, role: 'Juez', event: 'Firmó digitalmente', piece: `${action.type} · ${action.title}`, ip: ip(`${file.code}f${i}`), module: 'Firma Digital IOFE / DNIe' })
    action.sinoe?.forEach((n, k) => events.push({ stamp: n.deposito, actor: 'Sistema SINOE', role: 'Servicio automático', event: 'Notificó', piece: `${n.casilla} · ${n.destinatario}`, ip: ip(`${file.code}n${i}${k}`), module: 'Casilla Única Electrónica' }))
    if (i % 2 === 0) events.push({ stamp, actor: file.demandante, role: 'Parte procesal', event: 'Visualizó', piece: `${action.type} · ${action.title}`, ip: ip(`${file.code}v${i}`), module: 'Consulta de Expedientes' })
  })
  return events
}
