import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
}

function RevealBlock({ children, className = '' }: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function AboutSection() {
  const [campoImgError, setCampoImgError] = useState<boolean>(false);
  const [agroImgError, setAgroImgError] = useState<boolean>(false);
  const [plantasImgError, setPlantasImgError] = useState<boolean>(false);

  return (
    <div className="w-full overflow-x-clip bg-white">
      <style>{`
        @keyframes asirAboutFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes asirContourPulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.025); }
        }
        @keyframes asirRadarWave {
          0% { transform: scale(0.55); opacity: 0.85; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes asirFlowLine {
          to { stroke-dashoffset: -56; }
        }
        .asir-about-float {
          animation: asirAboutFloat 4.8s ease-in-out infinite;
        }
        .asir-contour-wave {
          transform-origin: center;
          animation: asirContourPulse 5.5s ease-in-out infinite;
        }
        .asir-radar-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: asirRadarWave 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .asir-flow-dash {
          animation: asirFlowLine 2.8s linear infinite;
        }
      `}</style>

      {/* 1. BANNER DE ANCHO COMPLETO: vistacampo.png de fondo + "Sobre nosotros" en blanco */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-emerald-950 text-white sm:min-h-[440px]">
        {!campoImgError && (
          <img
            src="/vistacampo.png"
            alt="Vista de campo en investigación agrícola"
            onError={() => setCampoImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-emerald-950/75 to-stone-950/55" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-emerald-300">
            Origen · Investigación en campo
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Sobre nosotros
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-100 sm:text-lg">
            ASIR nace como una investigación desarrollada principalmente en la{' '}
            <strong className="font-bold text-white">provincia de Cañete</strong>, contrastando
            el comportamiento real de las parcelas y las labores en terreno para construir un
            modelo con proyección <strong className="font-bold text-emerald-300">nacional e internacional</strong>.
          </p>
        </div>
      </section>

      {/* 2. BLOQUE ASIMÉTRICO CON agronomía.png + relato de investigación y realidad de campo */}
      <RevealBlock>
        <section className="relative w-full bg-white py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-800">
                De investigación a realidad parcelaria
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
                Lo que el trabajo en campo reveló frente a los registros dispersos.
              </h2>
              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                Durante el proceso de investigación en la provincia de Cañete se observó que, en la
                práctica diaria, cada parcela vive ritmos distintos de riego, labores, insumos y
                seguimiento, mientras que la información suele quedar fragmentada o tardía.
              </p>
              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                A partir de esa lectura directa de la realidad agrícola, ASIR estructuró una
                lógica centrada en la parcela para ordenar la operación y escalar hacia nuevas
                regiones a nivel nacional y mercados internacionales.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl asir-about-float">
                <div className="overflow-hidden bg-emerald-950 shadow-xl [clip-path:polygon(4%_0%,100%_6%,95%_100%,0%_94%)]">
                  {agroImgError ? (
                    <div className="flex h-72 w-full items-center justify-center bg-gradient-to-br from-emerald-900 to-teal-950 p-6 text-center text-sm font-semibold text-emerald-100">
                      agronomia.png · Levantamiento y criterio agronómico
                    </div>
                  ) : (
                    <img
                      src="/agronomia.png"
                      alt="Investigación y criterio agronómico en campo"
                      onError={() => setAgroImgError(true)}
                      className="h-72 w-full object-cover sm:h-80"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </RevealBlock>

      {/* 3. BLOQUE INTERMEDIO VERDE: Composición visual amplia con curvas de relieve, expansión y trazos vivos */}
      <RevealBlock>
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-emerald-400/15 blur-3xl" />

          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative flex h-64 w-full items-center justify-center sm:h-72">
                <svg
                  viewBox="0 0 460 260"
                  className="h-full w-full overflow-visible"
                  role="img"
                  aria-label="Visualización de expansión territorial y estructura parcelaria en campo"
                >
                  <defs>
                    <radialGradient id="asirFieldGlow" cx="50%" cy="50%" r="55%">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
                      <stop offset="65%" stopColor="#0d9488" stopOpacity="0.09" />
                      <stop offset="100%" stopColor="#022c22" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="asirArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6ee7b7" />
                      <stop offset="55%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#fb923c" />
                    </linearGradient>
                  </defs>

                  <ellipse cx="230" cy="132" rx="205" ry="112" fill="url(#asirFieldGlow)" />

                  {/* Curvas orgánicas de relieve y alcance */}
                  <g className="asir-contour-wave">
                    <path
                      d="M 38 168 C 92 74, 214 44, 344 76 C 406 92, 428 152, 384 198 C 336 248, 212 246, 118 218 C 62 202, 20 198, 38 168 Z"
                      fill="none"
                      stroke="rgba(167,243,208,0.25)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 78 162 C 122 96, 218 74, 318 98 C 366 110, 382 152, 348 186 C 310 222, 214 220, 140 198 C 96 185, 64 184, 78 162 Z"
                      fill="rgba(52,211,153,0.08)"
                      stroke="rgba(110,231,183,0.45)"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M 122 156 C 154 114, 222 100, 290 116 C 324 124, 336 150, 312 172 C 284 196, 218 194, 166 180 C 134 171, 112 170, 122 156 Z"
                      fill="rgba(16,185,129,0.16)"
                      stroke="#6ee7b7"
                      strokeWidth="2.2"
                    />
                  </g>

                  {/* Trayectoria fluida de evolución desde el terreno hacia nuevas zonas */}
                  <path
                    d="M 96 182 Q 195 148, 232 132 T 366 78"
                    fill="none"
                    stroke="url(#asirArcGrad)"
                    strokeWidth="2.8"
                    strokeDasharray="10 8"
                    className="asir-flow-dash"
                  />

                  {/* Ondas expansivas en núcleo de terreno y punto de expansión */}
                  <circle
                    cx="96"
                    cy="182"
                    r="16"
                    fill="none"
                    stroke="#6ee7b7"
                    strokeWidth="1.8"
                    className="asir-radar-ping"
                  />
                  <circle cx="96" cy="182" r="6" fill="#6ee7b7" />
                  <text x="52" y="206" fill="#d1fae5" fontSize="11" fontWeight="800" letterSpacing="0.06em">
                    TERRENO BASE
                  </text>

                  <circle cx="232" cy="132" r="7" fill="#38bdf8" />
                  <circle cx="232" cy="132" r="13" fill="none" stroke="#7dd3fc" strokeWidth="1.4" opacity="0.65" />
                  <text x="194" y="114" fill="#e0f2fe" fontSize="11" fontWeight="800" letterSpacing="0.06em">
                    ARQUITECTURA
                  </text>

                  <circle
                    cx="366"
                    cy="78"
                    r="16"
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="1.8"
                    className="asir-radar-ping"
                  />
                  <circle cx="366" cy="78" r="6.5" fill="#fb923c" />
                  <text x="318" y="58" fill="#fed7aa" fontSize="11" fontWeight="800" letterSpacing="0.06em">
                    ESCALA GLOBAL
                  </text>
                </svg>
              </div>
            </div>

            <div className="order-1 space-y-4 lg:order-2 lg:col-span-6">
              <span className="inline-block rounded-full border border-emerald-300/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-200">
                Lectura territorial y parcelaria
              </span>
              <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
                De la parcela observada en terreno a una arquitectura escalable.
              </h2>
              <p className="text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                El mapeo por parcela y la observación continua de las condiciones de cultivo
                permitieron validar cómo mantener orden operativo cuando crecen el número de lotes,
                los equipos de campo y el alcance geográfico.
              </p>
            </div>
          </div>
        </section>
      </RevealBlock>

      {/* 4. BLOQUE FINAL ASIMÉTRICO: agronomiaplantas.png + enfoque nacional e internacional */}
      <RevealBlock>
        <section className="w-full bg-white py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-800">
                Proyección nacional e internacional
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
                Criterio agronómico y orden para nuevas fronteras productivas.
              </h2>
              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                Lo que comenzó como investigación aplicada en la provincia de Cañete hoy sirve de
                base para acompañar operaciones multiparcelares en distintas zonas del país y
                proyectar el sistema a nivel internacional, cuidando tanto el manejo de la planta y
                el lote como la claridad de gestión.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div className="overflow-hidden bg-emerald-950 shadow-xl [clip-path:polygon(0%_6%,96%_0%,100%_94%,5%_100%)]">
                  {plantasImgError ? (
                    <div className="flex h-72 w-full items-center justify-center bg-gradient-to-br from-teal-900 to-emerald-950 p-6 text-center text-sm font-semibold text-emerald-100">
                      agronomiaplantas.png · Seguimiento de cultivo y parcela
                    </div>
                  ) : (
                    <img
                      src="/agronomiaplantas.png"
                      alt="Seguimiento agronómico de cultivo en parcela"
                      onError={() => setPlantasImgError(true)}
                      className="h-72 w-full object-cover sm:h-80"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </RevealBlock>
    </div>
  );
}