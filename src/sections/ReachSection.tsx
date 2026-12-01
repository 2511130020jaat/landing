import { useState } from 'react';

type ReachMode = 'nacional' | 'internacional';

interface SatTool {
  code: string;
  name: string;
  role: string;
  detail: string;
}

const SATELLITE_TOOLS: SatTool[] = [
  {
    code: '01',
    name: 'Índices espectrales de vegetación',
    role: 'Observación multiespectral',
    detail:
      'Acompaña el vigor y la variabilidad entre lotes a gran escala para priorizar revisiones sin recorrer a ciegas todo el terreno.',
  },
  {
    code: '02',
    name: 'Lectura de humedad y entorno',
    role: 'Variables territoriales',
    detail:
      'Integra señales de humedad superficial y comportamiento climático regional como apoyo a la planificación de campaña.',
  },
  {
    code: '03',
    name: 'Series históricas y trazado geoespacial',
    role: 'Continuidad en el tiempo',
    detail:
      'Permite comparar evolución de parcelas entre ciclos y respaldar la expansión de ASIR y ASIR IO hacia nuevas zonas y mercados.',
  },
];

export function ReachSection() {
  const [mode, setMode] = useState<ReachMode>('nacional');
  const [peruError, setPeruError] = useState<boolean>(false);
  const [mundoError, setMundoError] = useState<boolean>(false);

  return (
    <div className="w-full overflow-x-clip bg-[#03060e]">
      {/* 1. BLOQUE NACIONAL SUPERIOR */}
      <section className="relative w-full bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-stone-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-700" />
                Alcance Nacional · Despliegue de ASIR y ASIR IO
              </div>

              <h1 className="text-4xl font-black tracking-tight text-stone-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Proyección nacional con orden por parcela y capa conectada.
              </h1>

              <p className="text-sm leading-relaxed text-stone-600 sm:text-lg">
                ASIR y ASIR IO están diseñados para escalar a lo largo de las regiones agrícolas del
                Perú, adaptándose a distintos cultivos, tamaños de operación y ritmos de campaña.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMode('nacional')}
                className={
                  mode === 'nacional'
                    ? 'rounded-full bg-stone-900 px-4 py-2 text-xs font-bold text-white shadow-xs transition'
                    : 'rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition hover:border-stone-500'
                }
              >
                Alcance Nacional
              </button>
              <a
                href="#bloque-espacial-alcance"
                onClick={() => setMode('internacional')}
                className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition hover:border-stone-500 hover:text-stone-950"
              >
                Proyección Global ↓
              </a>
            </div>
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
            {/* Imagen limpia /peru.png */}
            <div className="flex justify-center lg:col-span-5">
              {!peruError ? (
                <img
                  src="/peru.png"
                  alt="Mapa del Perú y proyección nacional"
                  onError={() => setPeruError(true)}
                  className="max-h-96 w-full max-w-sm object-contain"
                />
              ) : (
                <div className="flex h-80 w-full max-w-sm items-center justify-center p-6 text-center text-sm font-semibold text-stone-500">
                  Coloca peru.png dentro de la carpeta public/ para mostrar el mapa del Perú.
                </div>
              )}
            </div>

            {/* Texto de alcance nacional */}
            <div className="space-y-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-stone-500">
                  Cobertura y escalabilidad en el país
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
                  Un mismo estándar de orden para distintas escalas productivas.
                </h2>
                <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                  Al crecer la cantidad de lotes, cuadrillas y campañas en el territorio nacional,
                  la estructura por parcela permite mantener trazabilidad clara mientras ASIR IO
                  aporta lectura conectada donde se requiera.
                </p>
              </div>

              <div className="grid gap-6 border-t border-stone-200 pt-6 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-stone-900">
                    Alcance de ASIR
                  </p>
                  <p className="text-sm leading-relaxed text-stone-600">
                    Ordena lotes, labores, insumos y cierre de campaña en operaciones pequeñas,
                    medianas y multiparcelares en todo el país.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-stone-900">
                    Alcance de ASIR IO
                  </p>
                  <p className="text-sm leading-relaxed text-stone-600">
                    Suma conectividad, señales de campo y visualización espacial como capa
                    complementaria y escalable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BLOQUE NOCTURNO ESPACIAL CON /mundo.png EN DIMENSIÓN PANORÁMICA + HERRAMIENTAS SATELITALES */}
      <section
        id="bloque-espacial-alcance"
        className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#03060e] py-16 text-white sm:py-24"
      >
        {!mundoError && (
          <img
            src="/mundo.png"
            alt="Vista nocturna del planeta Tierra desde el espacio"
            onError={() => setMundoError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
          />
        )}

        {/* Oscurecimiento suave para mantener alta legibilidad en el texto y las tarjetas */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03060e]/90 via-[#03060e]/55 to-[#03060e]/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-slate-200 backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Proyección Internacional · Espacio y teledetección
            </div>

            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Alcance global respaldado por lectura satelital.
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              El horizonte de ASIR y ASIR IO cruza fronteras conectando la gestión por parcela
              con herramientas satelitales que amplían la observación del territorio y el
              seguimiento del cultivo a escala.
            </p>

            <div className="space-y-3.5 pt-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-slate-400">
                Herramientas satelitales integradas al enfoque
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                {SATELLITE_TOOLS.map((tool) => (
                  <div
                    key={tool.code}
                    className="rounded-2xl border border-white/15 bg-black/75 p-4 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <span>SAT · {tool.code}</span>
                      <span className="text-slate-300">{tool.role}</span>
                    </div>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-white">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300/90">
                      {tool.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}