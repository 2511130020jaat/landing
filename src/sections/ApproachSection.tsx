import { useState } from 'react';

interface StageItem {
  code: string;
  title: string;
  tag: string;
  description: string;
  fieldAction: string;
}

const STAGES: StageItem[] = [
  {
    code: '01',
    title: 'Levantamiento de parcelas',
    tag: 'Base territorial',
    description:
      'Se delimita cada lote, su extensión, condiciones base y particularidades para que cada parcela tenga identidad propia desde el inicio.',
    fieldAction: 'Registro de lote, perímetro y ficha inicial',
  },
  {
    code: '02',
    title: 'Planificación por campaña',
    tag: 'Programación',
    description:
      'Se definen objetivos, ventanas de trabajo y criterios operativos por parcela alineados con la estrategia general de la campaña.',
    fieldAction: 'Cronograma de labores y metas por lote',
  },
  {
    code: '03',
    title: 'Ejecución de labores',
    tag: 'Trabajo en terreno',
    description:
      'Las cuadrillas y responsables realizan las actividades programadas en campo manteniendo claridad sobre qué se hace y en qué parcela.',
    fieldAction: 'Ejecución en surco con foco por lote',
  },
  {
    code: '04',
    title: 'Control de recursos',
    tag: 'Insumos y equipos',
    description:
      'Se ordena el uso de insumos, agua, maquinaria y horas de trabajo para evitar desperdicios o vacíos de información entre lotes.',
    fieldAction: 'Asignación y consumo trazable por etapa',
  },
  {
    code: '05',
    title: 'Seguimiento en campo',
    tag: 'Observación continua',
    description:
      'Se contrasta lo planificado con lo que ocurre realmente en el terreno para detectar desvíos o novedades a tiempo.',
    fieldAction: 'Lectura de avance y condición real del lote',
  },
  {
    code: '06',
    title: 'Ajuste y decisión',
    tag: 'Operación por lote',
    description:
      'Con información clara y oportuna, el equipo toma decisiones prácticas sin perder la visión conjunta del fondo.',
    fieldAction: 'Corrección oportuna y priorización de acciones',
  },
  {
    code: '07',
    title: 'Cierre y aprendizaje',
    tag: 'Mejora continua',
    description:
      'Cada ciclo deja historial comparable por parcela y campaña para afinar las siguientes operaciones a escala nacional e internacional.',
    fieldAction: 'Historial consolidado para la próxima campaña',
  },
];

// Ángulos alrededor de la rueda (empezando arriba en 01)
const NODE_ANGLES_DEG = [-90, -38.57, 12.86, 64.29, 115.71, 167.14, 218.57];

export function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState<number>(5); // Inicia en 06 como referencia visual
  const current = STAGES[activeIndex] ?? STAGES[0]!;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + STAGES.length) % STAGES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STAGES.length);
  };

  return (
    <div className="w-full overflow-x-clip bg-gradient-to-b from-stone-50 via-white to-stone-50/70">
      <style>{`
        @keyframes asirOrbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes asirCenterGlow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
        .asir-orbit-ring {
          transform-origin: center;
          animation: asirOrbitSpin 28s linear infinite;
        }
        .asir-center-breath {
          animation: asirCenterGlow 3.6s ease-in-out infinite;
        }
      `}</style>

      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:py-18 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-950/15 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-950 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            Enfoque operativo · Ciclo de 7 etapas
          </div>

          <h1 className="text-3xl font-black tracking-tight text-stone-950 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
            Una secuencia continua de campo, orden y decisión por parcela.
          </h1>

          <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
            Selecciona cualquier nodo de la rueda orbital, recorre paso a paso o haz clic en las
            tarjetas inferiores para ver cómo fluye el trabajo agrícola desde el levantamiento
            inicial hasta el cierre y aprendizaje.
          </p>
        </div>

        {/* Zona principal: Rueda orbital estilizada + Ficha destacada con cristal y profundidad */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Izquierda: Rueda orbital */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[350px] sm:w-[350px]">
              {/* Halo ambiental */}
              <div className="pointer-events-none absolute inset-6 rounded-full bg-emerald-500/10 blur-2xl" />

              {/* Anillo exterior giratorio */}
              <svg
                viewBox="0 0 340 340"
                className="pointer-events-none absolute inset-0 h-full w-full asir-orbit-ring"
                aria-hidden="true"
              >
                <circle
                  cx="170"
                  cy="170"
                  r="138"
                  fill="none"
                  stroke="rgba(6,78,59,0.16)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="170"
                  cy="170"
                  r="112"
                  fill="none"
                  stroke="rgba(16,185,129,0.28)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle cx="170" cy="32" r="4" fill="#10b981" />
              </svg>

              {/* Centro destacado de la etapa activa */}
              <div className="asir-center-breath relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-emerald-300/30 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 p-4 text-center text-white shadow-2xl sm:h-48 sm:w-48">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-300">
                  ETAPA {current.code} / 07
                </span>
                <p className="mt-1.5 text-base font-extrabold leading-tight text-white sm:text-lg">
                  {current.title}
                </p>
                <span className="mt-2 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-emerald-100 backdrop-blur-xs">
                  Ciclo ASIR
                </span>
              </div>

              {/* 7 nodos alrededor de la órbita */}
              {STAGES.map((stage, idx) => {
                const angleRad = ((NODE_ANGLES_DEG[idx] ?? -90) * Math.PI) / 180;
                const radiusPercent = 40.5;
                const leftPercent = 50 + radiusPercent * Math.cos(angleRad);
                const topPercent = 50 + radiusPercent * Math.sin(angleRad);
                const isSelected = idx === activeIndex;

                return (
                  <button
                    key={stage.code}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      left: `${leftPercent}%`,
                      top: `${topPercent}%`,
                    }}
                    aria-label={`Etapa ${stage.code}: ${stage.title}`}
                    aria-pressed={isSelected}
                    className={
                      isSelected
                        ? 'absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-emerald-300 bg-emerald-950 text-xs font-black text-white shadow-lg ring-4 ring-emerald-400/30 transition-all duration-300 scale-110'
                        : 'absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-stone-300 bg-white text-xs font-bold text-stone-700 shadow-sm transition-all duration-300 hover:scale-105 hover:border-emerald-800 hover:text-emerald-950'
                    }
                  >
                    {stage.code}
                  </button>
                );
              })}
            </div>

            {/* Controles inferior de navegación */}
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-stone-800 shadow-2xs transition hover:border-emerald-900 hover:bg-stone-50"
              >
                ← Etapa anterior
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-emerald-950 px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-900"
              >
                Siguiente etapa →
              </button>
            </div>
          </div>

          {/* Derecha: Ficha oscura con acentos de cristal y detalle de ejecución */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 p-7 text-white shadow-2xl sm:p-9">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-300">
                    PASO {current.code} DE 07
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-100 backdrop-blur-xs">
                    {current.tag}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {current.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                  {current.description}
                </p>

                <div className="mt-5 rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3 backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                    Aplicación práctica en lote
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                    {current.fieldAction}
                  </p>
                </div>

                {/* Mapa rápido de etapas */}
                <div className="mt-7 border-t border-white/15 pt-5">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-200/80">
                    Mapa rápido de etapas
                  </p>

                  <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {STAGES.map((stage, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={stage.code}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={
                            active
                              ? 'flex items-center gap-3 rounded-xl border border-emerald-300/50 bg-emerald-400/20 px-3.5 py-2.5 text-left text-xs font-bold text-white shadow-xs backdrop-blur-xs transition'
                              : 'flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-left text-xs font-medium text-emerald-100/80 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white'
                          }
                        >
                          <span
                            className={
                              active
                                ? 'font-mono text-[11px] font-black text-emerald-300'
                                : 'font-mono text-[11px] font-bold text-emerald-400/75'
                            }
                          >
                            {stage.code}
                          </span>
                          <span className="truncate">{stage.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Franja inferior de tarjetas de las 7 etapas para vista panorámica */}
        <div className="mt-14 border-t border-stone-200 pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-800">
                Vista completa del ciclo
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-stone-950 sm:text-2xl">
                Las 7 etapas conectadas en cada campaña
              </h2>
            </div>
            <span className="text-xs font-medium text-stone-500">
              Haz clic en cualquier tarjeta para enfocarla arriba
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.code}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={
                    isSelected
                      ? 'group flex flex-col justify-between rounded-2xl border-2 border-emerald-800 bg-emerald-950 p-5 text-left text-white shadow-lg transition'
                      : 'group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 text-left text-stone-900 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-700/50 hover:shadow-md'
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={
                          isSelected
                            ? 'font-mono text-xs font-black text-emerald-300'
                            : 'font-mono text-xs font-extrabold text-emerald-800'
                        }
                      >
                        ETAPA {stage.code}
                      </span>
                      <span
                        className={
                          isSelected
                            ? 'rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200'
                            : 'rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-900'
                        }
                      >
                        {stage.tag}
                      </span>
                    </div>

                    <h3
                      className={
                        isSelected
                          ? 'mt-3 text-base font-bold text-white'
                          : 'mt-3 text-base font-bold text-stone-950 group-hover:text-emerald-950'
                      }
                    >
                      {stage.title}
                    </h3>

                    <p
                      className={
                        isSelected
                          ? 'mt-2 text-xs leading-relaxed text-emerald-100/85'
                          : 'mt-2 text-xs leading-relaxed text-stone-600'
                      }
                    >
                      {stage.description}
                    </p>
                  </div>

                  <p
                    className={
                      isSelected
                        ? 'mt-4 border-t border-white/15 pt-2.5 text-[11px] font-semibold text-emerald-300'
                        : 'mt-4 border-t border-stone-100 pt-2.5 text-[11px] font-semibold text-emerald-800'
                    }
                  >
                    {stage.fieldAction}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}