import { useEffect, useState } from 'react';

interface ProductsSectionProps {
  onOpenLogin?: () => void;
}

interface FeatureItem {
  code: string;
  category: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  showcaseQuote: string;
  showcaseNote: string;
}

const ASIR_FEATURES: FeatureItem[] = [
  {
    code: '01',
    category: 'Trazabilidad',
    title: 'Ficha viva por unidad productiva',
    description:
      'Centraliza el historial, labores y comportamiento de cada parcela dentro de la operación general.',
    imageSrc: '/asir1.png',
    imageAlt: 'Vista oficial de ASIR 1: parcelas y lotes',
    showcaseQuote: '“Una base ordenada por lote evita que el historial de campo se pierda entre hojas sueltas.”',
    showcaseNote: 'ASIR es el núcleo diario donde cada parcela mantiene su contexto propio y comparable.',
  },
  {
    code: '02',
    category: 'Coordinación',
    title: 'Seguimiento claro de labores',
    description:
      'Acompaña el avance diario de tareas y recursos con lectura simple para quienes operan en el fundo.',
    imageSrc: '/asir2.png',
    imageAlt: 'Vista oficial de ASIR 2: ejecución en campo',
    showcaseQuote: '“Cuando el equipo ve con claridad qué toca hacer en cada lote, la coordinación fluye sin fricción.”',
    showcaseNote: 'Conecta el trabajo cotidiano en terreno con el criterio de supervisión y control.',
  },
  {
    code: '03',
    category: 'Decisiones',
    title: 'Comparativa entre ciclos',
    description:
      'Construye memoria operativa para mejorar la planificación de la siguiente campaña.',
    imageSrc: '/asir3.png',
    imageAlt: 'Vista oficial de ASIR 3: cierre y comparativa de campaña',
    showcaseQuote: '“Cada campaña cerrada deja lecturas concretas para planificar la siguiente con mayor seguridad.”',
    showcaseNote: 'Transforma la experiencia acumulada en criterio práctico para escalar sin improvisar.',
  },
];

const ASIR_IO_FEATURES: FeatureItem[] = [
  {
    code: '01',
    category: 'Conectividad',
    title: 'Nodos y enlaces de campo',
    description:
      'Conecta puntos operativos en terreno manteniendo estabilidad y claridad sin saturar el trabajo diario.',
    imageSrc: '/asirio1.png',
    imageAlt: 'Vista oficial de ASIR IO 1: conectividad en campo',
    showcaseQuote: '“ASIR IO acerca la lectura del terreno a la toma de decisiones sin volver compleja la operación.”',
    showcaseNote: 'Una capa conectada pensada para sumar señal útil en puntos clave del campo.',
  },
  {
    code: '02',
    category: 'Telemetría',
    title: 'Lectura ambiental y de suelo',
    description:
      'Integra señales de entorno y humedad para respaldar decisiones oportunas en cada lote.',
    imageSrc: '/asirio2.png',
    imageAlt: 'Vista oficial de ASIR IO 2: lectura y telemetría',
    showcaseQuote: '“Observar cómo responden el suelo y el entorno ayuda a actuar a tiempo y con criterio.”',
    showcaseNote: 'Complementa la gestión de ASIR con variables continuas sin invadir la rutina del operario.',
  },
  {
    code: '03',
    category: 'Modelado',
    title: 'Visualización espacial y automatización',
    description:
      'Proyecta parcelas y flujos automatizados en una capa dedicada junto a la gestión agrícola.',
    imageSrc: '/asirio3.png',
    imageAlt: 'Vista oficial de ASIR IO 3: visualización y automatización',
    showcaseQuote: '“Visualización espacial y automatización reunidas en una capa clara y diferenciada.”',
    showcaseNote: 'Proyecta el potencial técnico de ASIR IO manteniendo separada la operación diaria.',
  },
];

export function ProductsSection({ onOpenLogin }: ProductsSectionProps) {
  const [asirSlide, setAsirSlide] = useState<number>(0);
  const [ioSlide, setIoSlide] = useState<number>(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAsirSlide((prev) => (prev + 1) % ASIR_FEATURES.length);
      setIoSlide((prev) => (prev + 1) % ASIR_IO_FEATURES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const markBroken = (src: string) => {
    setBrokenImages((prev) => ({ ...prev, [src]: true }));
  };

  const activeAsir = ASIR_FEATURES[asirSlide] ?? ASIR_FEATURES[0]!;
  const activeIo = ASIR_IO_FEATURES[ioSlide] ?? ASIR_IO_FEATURES[0]!;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full overflow-x-clip bg-white">
      <style>{`
        @keyframes asirProdPulse {
          0%, 100% { transform: scale(1); opacity: 0.75; }
          50% { transform: scale(1.25); opacity: 1; }
        }
        .asir-prod-dot {
          animation: asirProdPulse 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* 1. BLOQUE NEGRO INTRODUCTORIO ARRIBA DE TODO */}
      <section className="relative w-full overflow-hidden bg-neutral-950 py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-5 lg:flex-row lg:items-end lg:px-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 asir-prod-dot" />
              Arquitectura de productos · Dos capas complementarias
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              Operación en campo y automatización conectada.
            </h1>

            <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">
              <strong className="font-bold text-white">ASIR</strong> ordena la gestión diaria por
              parcela y campaña; <strong className="font-bold text-amber-300">ASIR IO</strong>{' '}
              suma conectividad y lectura automatizada sin recargar el trabajo cotidiano.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('bloque-asir')}
              className="rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-neutral-950 transition hover:bg-emerald-400 sm:text-sm"
            >
              Explorar ASIR
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('bloque-asir-io')}
              className="rounded-full border border-amber-400/50 bg-amber-500/15 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-amber-200 transition hover:border-amber-300 hover:bg-amber-500/25 hover:text-white sm:text-sm"
            >
              Explorar ASIR IO ↓
            </button>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN PRINCIPAL: ASIR + asir1.png, asir2.png, asir3.png */}
      <section
        id="bloque-asir"
        className="w-full bg-gradient-to-b from-stone-50/70 via-white to-white py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Izquierda: Presentación de ASIR */}
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-emerald-50 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                Producto principal · Gestión agrícola
              </div>

              <h2 className="text-4xl font-black tracking-tight text-stone-950 sm:text-5xl">
                ASIR
              </h2>

              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                El corazón operativo para administrar parcelas, labores de campo, insumos y
                seguimiento de campaña con orden cotidiano. Pensado para que responsables de campo,
                jefaturas y dirección lean el mismo estado de cada lote sin fricción.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenLogin) {
                      onOpenLogin();
                    } else {
                      scrollToSection('galeria-asir');
                    }
                  }}
                  className="rounded-full bg-emerald-950 px-6 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-900 sm:text-sm"
                >
                  Ingresar a ASIR
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('bloque-asir-io')}
                  className="rounded-full border border-stone-300 bg-white px-5 py-3 text-xs font-bold text-stone-800 transition hover:border-emerald-900 hover:bg-stone-50 sm:text-sm"
                >
                  Ir a ASIR IO ↓
                </button>
              </div>
            </div>

            {/* Derecha: 3 ejes interactivos */}
            <div className="space-y-4 lg:col-span-7">
              {ASIR_FEATURES.map((item, idx) => {
                const selected = idx === asirSlide;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setAsirSlide(idx)}
                    className={
                      selected
                        ? 'w-full rounded-2xl border-2 border-emerald-700 bg-emerald-950 p-5 text-left text-white shadow-lg transition'
                        : 'w-full rounded-2xl border border-stone-200/90 bg-white p-5 text-left text-stone-900 shadow-2xs transition hover:border-emerald-800/40 hover:shadow-sm'
                    }
                  >
                    <div className="flex items-center justify-between gap-3 text-[11px] font-extrabold uppercase tracking-wider">
                      <span className={selected ? 'text-emerald-300' : 'text-emerald-800'}>
                        {item.code} · {item.category}
                      </span>
                      <span className={selected ? 'text-emerald-200' : 'text-stone-400'}>
                        {item.category}
                      </span>
                    </div>
                    <h3
                      className={
                        selected
                          ? 'mt-1.5 text-lg font-bold text-white'
                          : 'mt-1.5 text-lg font-bold text-stone-950'
                      }
                    >
                      {item.title}
                    </h3>
                    <p
                      className={
                        selected
                          ? 'mt-1 text-xs leading-relaxed text-emerald-100/85 sm:text-sm'
                          : 'mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm'
                      }
                    >
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Escaparate visual de ASIR con frases propias del producto (sin repetir los ejes de arriba) */}
          <div
            id="galeria-asir"
            className="mt-12 grid items-center gap-8 rounded-[2rem] border border-emerald-950/10 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 p-6 text-white shadow-xl sm:p-8 lg:grid-cols-12"
          >
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-block rounded-full border border-emerald-300/30 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-200">
                Gestión diaria · ASIR
              </span>
              <h3 className="text-xl font-black leading-snug tracking-tight text-white sm:text-2xl">
                {activeAsir.showcaseQuote}
              </h3>
              <p className="text-sm leading-relaxed text-emerald-100/85">
                {activeAsir.showcaseNote}
              </p>

              <div className="flex items-center gap-2 pt-2">
                {ASIR_FEATURES.map((item, idx) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setAsirSlide(idx)}
                    aria-label={`Ver captura ${item.code} de ASIR`}
                    className={
                      idx === asirSlide
                        ? 'h-2.5 w-8 rounded-full bg-emerald-400 transition-all'
                        : 'h-2.5 w-2.5 rounded-full bg-white/25 transition-all hover:bg-white/50'
                    }
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/30 shadow-2xl">
                {brokenImages[activeAsir.imageSrc] ? (
                  <div className="flex h-64 w-full flex-col items-center justify-center bg-emerald-950/80 p-6 text-center sm:h-80">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-300">
                      Gestión diaria · ASIR
                    </span>
                    <p className="mt-2 text-lg font-bold text-white">{activeAsir.showcaseQuote}</p>
                  </div>
                ) : (
                  <img
                    src={activeAsir.imageSrc}
                    alt={activeAsir.imageAlt}
                    onError={() => markBroken(activeAsir.imageSrc)}
                    className="h-64 w-full object-cover object-top sm:h-80"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FRANJA DIVISORIA OSCURA LÍNEA DIFERENCIADA ASIR IO */}
      <div className="w-full border-y border-white/10 bg-neutral-950 py-3.5 text-center text-[11px] font-extrabold uppercase tracking-[0.26em] text-amber-300">
        Línea diferenciada · ASIR IO · Capa conectada y automatizada
      </div>

      {/* 4. SECCIÓN ASIR IO CON EFECTO OSCURO PROFUNDO + asirio1.png, asirio2.png, asirio3.png */}
      <section
        id="bloque-asir-io"
        className="relative w-full overflow-hidden bg-gradient-to-br from-neutral-950 via-slate-950 to-blue-950 py-16 text-white sm:py-20"
      >
        <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-200">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Línea IO · Conectividad y automatización
              </div>

              <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                ASIR IO
              </h2>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Extiende la operación con lectura conectada, sensores, enlaces y vistas de parcela
                en una capa clara y separada de la rutina diaria, cuidando la simplicidad en campo.
              </p>

              <div className="flex items-center gap-2 pt-1">
                {ASIR_IO_FEATURES.map((item, idx) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setIoSlide(idx)}
                    aria-label={`Ver etapa ${item.code} de ASIR IO`}
                    className={
                      idx === ioSlide
                        ? 'h-2.5 w-8 rounded-full bg-amber-400 transition-all'
                        : 'h-2.5 w-2.5 rounded-full bg-white/20 transition-all hover:bg-white/45'
                    }
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {ASIR_IO_FEATURES.map((item, idx) => {
                const selected = idx === ioSlide;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setIoSlide(idx)}
                    className={
                      selected
                        ? 'w-full rounded-2xl border-2 border-amber-400/80 bg-neutral-900/90 p-5 text-left text-white shadow-xl backdrop-blur-md transition'
                        : 'w-full rounded-2xl border border-white/10 bg-black/45 p-5 text-left text-slate-200 transition hover:border-amber-300/40 hover:bg-neutral-900/70'
                    }
                  >
                    <div className="flex items-center justify-between gap-3 text-[11px] font-extrabold uppercase tracking-wider">
                      <span className={selected ? 'text-amber-300' : 'text-sky-300'}>
                        {item.code} · {item.category}
                      </span>
                      <span className={selected ? 'text-amber-200' : 'text-slate-400'}>
                        {item.category}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Escaparate visual oscuro de ASIR IO con frases propias del producto */}
          <div className="mt-12 grid items-center gap-8 rounded-[2rem] border border-amber-400/20 bg-neutral-950/85 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <span className="inline-block rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-200">
                Capa conectada · ASIR IO
              </span>
              <h3 className="text-xl font-black leading-snug tracking-tight text-white sm:text-2xl">
                {activeIo.showcaseQuote}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                {activeIo.showcaseNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-amber-400/25 bg-black shadow-2xl">
                {brokenImages[activeIo.imageSrc] ? (
                  <div className="flex h-64 w-full flex-col items-center justify-center bg-neutral-950 p-6 text-center sm:h-80">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                      Capa conectada · ASIR IO
                    </span>
                    <p className="mt-2 text-lg font-bold text-white">{activeIo.showcaseQuote}</p>
                  </div>
                ) : (
                  <img
                    src={activeIo.imageSrc}
                    alt={activeIo.imageAlt}
                    onError={() => markBroken(activeIo.imageSrc)}
                    className="h-64 w-full object-cover object-top sm:h-80"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}