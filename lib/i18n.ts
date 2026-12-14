export type Lang = 'es' | 'qu' | 'ay'

export const languages: { code: Lang; label: string; native: string }[] = [
  { code: 'es', label: 'ES', native: 'Español' },
  { code: 'qu', label: 'QU', native: 'Runasimi' },
  { code: 'ay', label: 'AY', native: 'Aymar aru' },
]

const dictionary = {
  heroTitle: { es: 'La justicia, más cerca de ti.', qu: 'Chaninchayqa aswan qayllaykipim.', ay: "Chiqapa lurawixa juma jak'ankiw." },
  consulta: { es: 'Consulta de Expedientes', qu: 'Qillqasqa Expedientekuna Maskay', ay: 'Expediente Thaqhaña' },
  mesa: { es: 'Mesa de Partes Virtual', qu: 'Virtual Qillqa Chaskina', ay: 'Virtual Qillqa Katuqaña' },
  resumen: { es: 'Resumen del expediente', qu: 'Expedientepa Pisichaynin', ay: "Expedientena Qillqata Juk'aptayawi" },
  partes: { es: 'Partes procesales', qu: 'Purisqapi Kaqkuna', ay: "Ch'axwawi Purinaka" },
  indice: { es: 'Índice Digital', qu: 'Digital Yupaq', ay: 'Digital Jakhuwi' },
  historial: { es: 'Historial de actuaciones', qu: 'Rurasqakunapa Qillqan', ay: 'Lurawinakana Sarawi' },
  consultar: { es: 'Consultar expediente', qu: 'Expedienteta Maskay', ay: 'Expediente Thaqhaña' },
} satisfies Record<string, Record<Lang, string>>

export type TKey = keyof typeof dictionary

export const translate = (lang: Lang, key: TKey) => dictionary[key][lang]
