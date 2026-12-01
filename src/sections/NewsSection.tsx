import { useState } from 'react';

interface NewsArticle {
  id: string;
  tag: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  body: string[];
  imageSrc: string;
  imageAlt: string;
  theme: 'emerald' | 'dark' | 'light';
}

const ARTICLES: NewsArticle[] = [
  {
    id: 'evolucion-parcelaria',
    tag: 'Operación agrícola · Trazabilidad',
    dateLabel: 'Campaña activa',
    title: 'Consolidación del modelo multiparcelar en trabajo real de campo',
    excerpt:
      'La validación en terreno reafirma la importancia de tratar cada parcela con trazabilidad propia mientras se conserva la visión conjunta de la operación y el ciclo productivo.',
    body: [
      'Cuando una operación crece en número de lotes, cultivos y labores diarias, depender de notas dispersas dificulta comparar campañas o detectar desvíos a tiempo.',
      'ASIR ordena la información por unidad productiva para que el registro cotidiano de campo alimente una lectura clara tanto para quien ejecuta como para quien planifica.',
    ],
    imageSrc: '/imagen1.png',
    imageAlt: 'Parcelas agrícolas y operación multiparcelar en campo',
    theme: 'emerald',
  },
  {
    id: 'arquitectura-dos-capas',
    tag: 'ASIR y ASIR IO · Diseño del sistema',
    dateLabel: 'Arquitectura',
    title: 'Separación clara entre gestión agrícola en ASIR y capa conectada ASIR IO',
    excerpt:
      'Mantener ASIR enfocado en la rutina diaria por parcela y ASIR IO como capa conectada evita saturar el trabajo de campo y permite que ambas líneas evolucionen con orden.',
    body: [
      'No todo productor necesita la misma complejidad en el mismo momento: la gestión diaria requiere agilidad y claridad, mientras la telemetría y la automatización aportan profundidad conectada.',
      'Al separar ambas capas sobre una base coherente, el sistema acompaña el crecimiento de la operación sin imponer pasos innecesarios en el día a día.',
    ],
    imageSrc: '/imagen2.png',
    imageAlt: 'Arquitectura y monitoreo conectado de ASIR IO',
    theme: 'dark',
  },
  {
    id: 'criterio-agronomico',
    tag: 'Enfoque técnico · Lectura de cultivo',
    dateLabel: 'Metodología',
    title: 'Del dato suelto al criterio práctico en cada etapa del cultivo',
    excerpt:
      'Registrar labores y observaciones con estructura convierte el seguimiento de cada lote en memoria útil para decidir mejor en la siguiente ventana operativa.',
    body: [
      'La tecnología agrícola aporta valor real cuando simplifica la lectura del cultivo y respeta los tiempos reales de campo.',
      'Con fichas por parcela y seguimiento continuo, cada ciclo suma referencias comparables para afinar decisiones técnicas y operativas.',
    ],
    imageSrc: '/imagen3.png',
    imageAlt: 'Revisión de cultivo y desarrollo de plantas en parcela',
    theme: 'light',
  },
  {
    id: 'afiliacion-drones',
    tag: 'Alianzas y captura aérea · Drones',
    dateLabel: 'Integración aérea',
    title: 'Afiliación con proveedores de drones para sumar captura aérea al sistema',
    excerpt:
      'Articulamos esquemas de afiliación con operadores y proveedores de drones para incorporar vuelos y levantamientos aéreos dentro del flujo de análisis territorial.',
    body: [
      'La captura aérea con drones complementa el seguimiento de lotes cuando se requiere cobertura rápida y detallada de zonas extensas o de difícil acceso.',
      'Integrar estos proveedores al ecosistema permite conectar la información aérea con la gestión por parcela y la capa analítica del sistema.',
    ],
    imageSrc: '/imagen4.png',
    imageAlt: 'Afiliación con proveedores de drones para captura aérea',
    theme: 'dark',
  },
  {
    id: 'programa-sensores-mantenimiento',
    tag: 'Despliegue en campo · Sensores y soporte',
    dateLabel: 'Programa operativo',
    title: 'Ejecución de programa en campo para instalación de sensores y mantenimiento',
    excerpt:
      'Implementamos un programa estructurado para que un equipo técnico especializado instale sensores, ejecute mantenimientos periódicos y asegure la continuidad del hardware.',
    body: [
      'Un sistema conectado en campo necesita más que un buen software: requiere instalación ordenada, calibración y mantenimiento preventivo para sostener datos confiables.',
      'Mediante este programa, el grupo asignado coordina despliegues, revisiones técnicas y recambios para mantener la infraestructura operativa en cada campaña.',
    ],
    imageSrc: '/imagen5.png',
    imageAlt: 'Programa de instalación de sensores y mantenimiento en campo',
    theme: 'light',
  },
];

export function NewsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [brokenImgs, setBrokenImgs] = useState<Record<string, boolean>>({});

  const markBroken = (src: string) => {
    setBrokenImgs((prev) => ({ ...prev, [src]: true }));
  };

  const leadArticle = ARTICLES[0];
  const pairedArticles = ARTICLES.slice(1, 3);
  const remainingArticles = ARTICLES.slice(3);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderMedia = (article: NewsArticle, heightClass: string) => {
    if (brokenImgs[article.imageSrc]) {
      return (
        <div
          className={`flex ${heightClass} w-full items-center justify-center rounded-xs border border-white/15 bg-stone-900/70 p-4 text-center text-xs font-semibold text-stone-300 backdrop-blur-xs`}
        >
          {article.imageAlt}
        </div>
      );
    }

    return (
      <div
        className={`overflow-hidden rounded-xs border border-black/15 bg-stone-950/25 ${heightClass}`}
      >
        <img
          src={article.imageSrc}
          alt={article.imageAlt}
          onError={() => markBroken(article.imageSrc)}
          className="h-full w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
        />
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-clip bg-gradient-to-b from-stone-100/80 via-stone-50 to-stone-100/70">
      {/* CABECERA EDITORIAL */}
      <section className="mx-auto w-full max-w-7xl px-5 pt-14 pb-10 sm:pt-20 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-xs border border-emerald-950/20 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-950 backdrop-blur-md">
            <span className="h-2 w-2 rounded-xs bg-emerald-600" />
            Noticias y avances · ASIR y ASIR IO
          </div>

          <h1 className="text-4xl font-black tracking-tight text-stone-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Novedades de campo y evolución del sistema.
          </h1>

          <p className="text-sm leading-relaxed text-stone-600 sm:text-lg">
            Avances operativos, criterios de arquitectura y expansión del sistema con diseño
            translúcido y ritmo editorial variado.
          </p>
        </div>
      </section>

      {/* CUERPO PRINCIPAL: BLOQUES APILADOS UNO DEBAJO DEL OTRO + PAR A LA MISMA ALTURA */}
      <section className="mx-auto w-full max-w-7xl space-y-10 px-5 pb-20 lg:px-8">
        {/* 1. NOTA PRINCIPAL APILADA */}
        {leadArticle && (
          <article className="grid items-center gap-8 rounded-xs border border-emerald-300/20 bg-gradient-to-br from-emerald-950/95 via-emerald-900/90 to-teal-950/95 p-6 text-white shadow-xl backdrop-blur-md sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-wider">
                <span className="rounded-xs border border-emerald-300/30 bg-white/10 px-3 py-1 text-emerald-200 backdrop-blur-xs">
                  {leadArticle.tag}
                </span>
                <span className="text-emerald-200/80">{leadArticle.dateLabel}</span>
              </div>

              <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                {leadArticle.title}
              </h2>

              <p className="text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                {leadArticle.excerpt}
              </p>

              {expandedId === leadArticle.id && (
                <div className="space-y-2.5 border-t border-white/15 pt-4 text-sm leading-relaxed text-emerald-50/90">
                  {leadArticle.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => toggleExpand(leadArticle.id)}
                  className="rounded-xs bg-emerald-400 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-emerald-950 transition hover:bg-emerald-300"
                >
                  {expandedId === leadArticle.id ? 'Ocultar nota' : 'Leer nota completa'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              {renderMedia(leadArticle, 'h-64 sm:h-80')}
            </div>
          </article>
        )}

        {/* 2. PAR DE NOTAS A LA MISMA ALTURA (items-stretch + h-full) */}
        {pairedArticles.length > 0 && (
          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {pairedArticles.map((article) => {
              const isDark = article.theme === 'dark';
              return (
                <article
                  key={article.id}
                  className={
                    isDark
                      ? 'flex h-full flex-col justify-between rounded-xs border border-white/15 bg-neutral-950/85 p-6 text-white shadow-lg backdrop-blur-md sm:p-7'
                      : 'flex h-full flex-col justify-between rounded-xs border border-stone-300/80 bg-white/75 p-6 text-stone-900 shadow-xs backdrop-blur-md sm:p-7'
                  }
                >
                  <div className="space-y-4">
                    {renderMedia(article, 'h-48 sm:h-52')}

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                      <span className={isDark ? 'text-amber-300' : 'text-emerald-800'}>
                        {article.tag}
                      </span>
                      <span className={isDark ? 'text-slate-400' : 'text-stone-500'}>
                        {article.dateLabel}
                      </span>
                    </div>

                    <h3
                      className={
                        isDark
                          ? 'text-xl font-black leading-snug tracking-tight text-white sm:text-2xl'
                          : 'text-xl font-black leading-snug tracking-tight text-stone-950 sm:text-2xl'
                      }
                    >
                      {article.title}
                    </h3>

                    <p
                      className={
                        isDark
                          ? 'text-sm leading-relaxed text-slate-300'
                          : 'text-sm leading-relaxed text-stone-600'
                      }
                    >
                      {article.excerpt}
                    </p>

                    {expandedId === article.id && (
                      <div
                        className={
                          isDark
                            ? 'space-y-2 border-t border-white/15 pt-3 text-xs leading-relaxed text-slate-200 sm:text-sm'
                            : 'space-y-2 border-t border-stone-200 pt-3 text-xs leading-relaxed text-stone-700 sm:text-sm'
                        }
                      >
                        {article.body.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-5">
                    <button
                      type="button"
                      onClick={() => toggleExpand(article.id)}
                      className={
                        isDark
                          ? 'rounded-xs border border-amber-300/40 bg-amber-400/15 px-4 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-400/25 hover:text-white'
                          : 'rounded-xs border border-stone-300 bg-white/80 px-4 py-2 text-xs font-bold text-stone-900 transition hover:border-emerald-900 hover:bg-emerald-50'
                      }
                    >
                      {expandedId === article.id ? 'Ocultar nota' : 'Leer nota'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 3. BLOQUES ADICIONALES UNO DEBAJO DEL OTRO CON DISEÑO HORIZONTAL */}
        {remainingArticles.length > 0 && (
          <div className="space-y-6">
            {remainingArticles.map((article, idx) => {
              const isDark = article.theme === 'dark';
              const reverseMedia = idx % 2 === 1;

              return (
                <article
                  key={article.id}
                  className={
                    isDark
                      ? 'grid items-center gap-6 rounded-xs border border-white/15 bg-slate-950/85 p-6 text-white shadow-lg backdrop-blur-md sm:p-7 lg:grid-cols-12'
                      : 'grid items-center gap-6 rounded-xs border border-stone-300/80 bg-white/75 p-6 text-stone-900 shadow-2xs backdrop-blur-md sm:p-7 lg:grid-cols-12'
                  }
                >
                  <div
                    className={
                      reverseMedia
                        ? 'space-y-3 lg:order-2 lg:col-span-7'
                        : 'space-y-3 lg:col-span-7'
                    }
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                      <span className={isDark ? 'text-sky-300' : 'text-emerald-800'}>
                        {article.tag}
                      </span>
                      <span className={isDark ? 'text-slate-400' : 'text-stone-500'}>
                        · {article.dateLabel}
                      </span>
                    </div>

                    <h3
                      className={
                        isDark
                          ? 'text-xl font-black tracking-tight text-white sm:text-2xl'
                          : 'text-xl font-black tracking-tight text-stone-950 sm:text-2xl'
                      }
                    >
                      {article.title}
                    </h3>

                    <p
                      className={
                        isDark
                          ? 'text-sm leading-relaxed text-slate-300'
                          : 'text-sm leading-relaxed text-stone-600'
                      }
                    >
                      {article.excerpt}
                    </p>

                    {expandedId === article.id && (
                      <div
                        className={
                          isDark
                            ? 'space-y-2 border-t border-white/15 pt-3 text-xs leading-relaxed text-slate-200 sm:text-sm'
                            : 'space-y-2 border-t border-stone-200 pt-3 text-xs leading-relaxed text-stone-700 sm:text-sm'
                        }
                      >
                        {article.body.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    )}

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleExpand(article.id)}
                        className={
                          isDark
                            ? 'rounded-xs bg-sky-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-sky-300'
                            : 'rounded-xs bg-emerald-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-900'
                        }
                      >
                        {expandedId === article.id ? 'Ocultar nota' : 'Leer nota completa'}
                      </button>
                    </div>
                  </div>

                  <div
                    className={
                      reverseMedia ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'
                    }
                  >
                    {renderMedia(article, 'h-48 sm:h-52')}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}