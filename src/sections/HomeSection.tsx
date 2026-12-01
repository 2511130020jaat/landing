import { useEffect, useState } from 'react';
import type { TabId } from '../data/landingData';

const TOTAL_SCENES = 4;

const SCENE_LABELS = [
  'Selección de parcelas',
  'Bomba, válvulas, sensores y tuberías',
  'Informe y desglose de costos',
  'Sensores midiendo en vivo',
];

interface HomeSectionProps {
  onSelectTab?: (tab: TabId) => void;
}

export function HomeSection({ onSelectTab }: HomeSectionProps) {
  const [sceneIndex, setSceneIndex] = useState<number>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % TOTAL_SCENES);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const handleTabClick = (tab: TabId, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onSelectTab) {
      e.preventDefault();
      onSelectTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full overflow-x-clip bg-stone-50 text-slate-900">
      <section className="relative w-full border-b border-stone-200 bg-gradient-to-b from-stone-100/90 via-stone-50 to-white py-14 sm:py-18 lg:py-22">
        <style>{`
          @keyframes asirFineLotA {
            0%, 30% { opacity: 1; transform: translateY(-1px); }
            36%, 100% { opacity: 0.65; transform: translateY(0px); }
          }
          @keyframes asirFineLotB {
            0%, 32% { opacity: 0.65; transform: translateY(0px); }
            38%, 64% { opacity: 1; transform: translateY(-1px); }
            70%, 100% { opacity: 0.65; transform: translateY(0px); }
          }
          @keyframes asirFineLotC {
            0%, 66% { opacity: 0.65; transform: translateY(0px); }
            72%, 96% { opacity: 1; transform: translateY(-1px); }
            100% { opacity: 0.65; transform: translateY(0px); }
          }
          @keyframes asirFineScan {
            0% { transform: translateY(0px); opacity: 0; }
            20% { opacity: 0.65; }
            80% { opacity: 0.65; }
            100% { transform: translateY(260px); opacity: 0; }
          }
          @keyframes asirFinePipe {
            from { stroke-dashoffset: 520; }
            to { stroke-dashoffset: 0; }
          }
          @keyframes asirFineFlow {
            to { stroke-dashoffset: -32; }
          }
          @keyframes asirFineSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes asirFineFadeUp {
            0% { opacity: 0; transform: translateY(8px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes asirFinePulse {
            0% { transform: scale(0.7); opacity: 0.7; }
            100% { transform: scale(2.1); opacity: 0; }
          }

          .asir-fine-lot-a {
            transform-box: fill-box;
            transform-origin: center;
            animation: asirFineLotA 5.2s ease-in-out infinite;
          }
          .asir-fine-lot-b {
            transform-box: fill-box;
            transform-origin: center;
            animation: asirFineLotB 5.2s ease-in-out infinite;
          }
          .asir-fine-lot-c {
            transform-box: fill-box;
            transform-origin: center;
            animation: asirFineLotC 5.2s ease-in-out infinite;
          }
          .asir-fine-scan {
            animation: asirFineScan 4.2s ease-in-out infinite;
          }
          .asir-fine-pipe {
            stroke-dasharray: 520;
            animation: asirFinePipe 1.6s ease-out forwards;
          }
          .asir-fine-flow {
            stroke-dasharray: 4 12;
            animation: asirFineFlow 1.6s linear infinite;
          }
          .asir-fine-spin {
            transform-box: fill-box;
            transform-origin: center;
            animation: asirFineSpin 3.6s linear infinite;
          }
          .asir-fine-up-1 { animation: asirFineFadeUp 0.45s ease-out 0.08s both; }
          .asir-fine-up-2 { animation: asirFineFadeUp 0.45s ease-out 0.2s both; }
          .asir-fine-up-3 { animation: asirFineFadeUp 0.45s ease-out 0.32s both; }
          .asir-fine-up-4 { animation: asirFineFadeUp 0.45s ease-out 0.44s both; }
          .asir-fine-pulse {
            transform-box: fill-box;
            transform-origin: center;
            animation: asirFinePulse 2.6s ease-out infinite;
          }
        `}</style>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* COLUMNA IZQUIERDA */}
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 border border-stone-300 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-700">
                <span className="h-1.5 w-1.5 bg-emerald-800" />
                Ingeniería multiparcelar · Campo nacional e internacional
              </div>

              <h1 className="max-w-xl text-2xl font-black uppercase tracking-tight text-slate-950 sm:text-3xl lg:text-[2.05rem] lg:leading-[1.16]">
                EL AGRO MULTIPARCELAR MERECE{' '}
                <span className="border-b-2 border-emerald-800 pb-0.5 text-emerald-950">
                  ESTRUCTURA REAL,
                </span>{' '}
                NO HOJAS DISPERSAS.
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                ASIR organiza parcelas, labores, recursos y decisiones de campaña para operaciones
                agrícolas a nivel nacional e internacional, integrando lectura de terreno, sensores,
                clima y trazabilidad por lote.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#enfoque"
                  onClick={(e) => handleTabClick('enfoque', e)}
                  className="border border-emerald-950 bg-emerald-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-900 sm:text-sm"
                >
                  Recorrer las 7 etapas
                </a>

                <a
                  href="#alcance"
                  onClick={(e) => handleTabClick('alcance', e)}
                  className="border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 transition hover:border-slate-500 hover:bg-stone-50 sm:text-sm"
                >
                  Ver alcance nacional e internacional
                </a>
              </div>

              <div className="pt-1">
                <a
                  href="#productos"
                  onClick={(e) => handleTabClick('productos', e)}
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-900 hover:text-slate-950"
                >
                  <span className="h-1.5 w-1.5 bg-emerald-800" />
                  Capa conectada y automatizada: explora ASIR IO →
                </a>
              </div>
            </div>

            {/* COLUMNA DERECHA: ANIMACIONES SOBRIAS Y AUTÓNOMAS */}
            <div className="lg:col-span-6">
              <div className="relative min-h-72 w-full sm:min-h-80">
                <div className="mb-2.5 flex items-center justify-end pr-2 sm:pr-8">
                  <span className="border border-slate-300 bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-700">
                    {SCENE_LABELS[sceneIndex]}
                  </span>
                </div>

                {/* 1. SELECCIÓN SECUENCIAL DE PARCELAS */}
                {sceneIndex === 0 && (
                  <svg
                    key="scene-0"
                    viewBox="0 0 580 300"
                    className="h-72 w-full overflow-visible sm:h-80"
                    role="img"
                    aria-label="Selección secuencial de parcelas agrícolas"
                  >
                    <line
                      x1="24"
                      y1="16"
                      x2="556"
                      y2="16"
                      stroke="#065f46"
                      strokeWidth="1.2"
                      className="asir-fine-scan"
                    />

                    <g className="asir-fine-lot-a">
                      <polygon
                        points="34,56 176,38 194,234 48,252"
                        fill="#065f46"
                        fillOpacity="0.14"
                        stroke="#064e3b"
                        strokeWidth="2"
                      />
                      <text x="114" y="144" textAnchor="middle" fill="#064e3b" fontSize="13.5" fontWeight="800" letterSpacing="0.06em">
                        LOTE A-04
                      </text>
                      <text x="114" y="164" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700" letterSpacing="0.12em">
                        18.4 HA · ACTIVO
                      </text>
                    </g>

                    <g className="asir-fine-lot-b">
                      <polygon
                        points="220,48 394,34 414,226 238,242"
                        fill="#0369a1"
                        fillOpacity="0.12"
                        stroke="#0c4a6e"
                        strokeWidth="2"
                      />
                      <text x="316" y="138" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" letterSpacing="0.06em">
                        LOTE B-09
                      </text>
                      <text x="316" y="158" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700" letterSpacing="0.12em">
                        24.0 HA · RIEGO
                      </text>
                    </g>

                    <g className="asir-fine-lot-c">
                      <polygon
                        points="432,54 548,70 536,228 434,212"
                        fill="#334155"
                        fillOpacity="0.12"
                        stroke="#1e293b"
                        strokeWidth="2"
                      />
                      <text x="490" y="142" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" letterSpacing="0.06em">
                        C-02
                      </text>
                      <text x="490" y="162" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700" letterSpacing="0.12em">
                        11.2 HA · CONTROL
                      </text>
                    </g>
                  </svg>
                )}

                {/* 2. BOMBA, VÁLVULAS, SENSORES Y TUBERÍAS */}
                {sceneIndex === 1 && (
                  <svg
                    key="scene-1"
                    viewBox="0 0 580 300"
                    className="h-72 w-full overflow-visible sm:h-80"
                    role="img"
                    aria-label="Red hidráulica con bomba, válvulas, sensores y tuberías"
                  >
                    <path
                      d="M 82 222 L 82 108 L 292 108 L 292 200 M 292 108 L 492 108 L 492 200"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth="4.5"
                      strokeLinejoin="miter"
                      className="asir-fine-pipe"
                    />
                    <path
                      d="M 82 222 L 82 108 L 292 108 L 292 200 M 292 108 L 492 108 L 492 200"
                      fill="none"
                      stroke="#0284c7"
                      strokeWidth="2"
                      className="asir-fine-flow"
                    />

                    {/* Bomba */}
                    <g className="asir-fine-up-1">
                      <circle cx="82" cy="222" r="28" fill="#ffffff" stroke="#064e3b" strokeWidth="2.2" />
                      <g className="asir-fine-spin">
                        <line x1="68" y1="222" x2="96" y2="222" stroke="#064e3b" strokeWidth="2" />
                        <line x1="82" y1="208" x2="82" y2="236" stroke="#064e3b" strokeWidth="2" />
                      </g>
                      <text x="82" y="268" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800" letterSpacing="0.1em">
                        BOMBA
                      </text>
                    </g>

                    {/* Válvulas */}
                    <g className="asir-fine-up-2">
                      <rect x="276" y="92" width="32" height="32" fill="#064e3b" stroke="#ffffff" strokeWidth="1.5" />
                      <text x="292" y="112" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
                        V1
                      </text>
                      <text x="292" y="78" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700" letterSpacing="0.1em">
                        VÁLVULA V1
                      </text>

                      <rect x="476" y="92" width="32" height="32" fill="#0c4a6e" stroke="#ffffff" strokeWidth="1.5" />
                      <text x="492" y="112" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
                        V2
                      </text>
                      <text x="492" y="78" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700" letterSpacing="0.1em">
                        VÁLVULA V2
                      </text>
                    </g>

                    {/* Sensores */}
                    <g className="asir-fine-up-3">
                      <circle cx="292" cy="208" r="18" fill="none" stroke="#0369a1" strokeWidth="1.5" className="asir-fine-pulse" />
                      <circle cx="292" cy="208" r="14" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
                      <text x="292" y="212" textAnchor="middle" fill="#0c4a6e" fontSize="10" fontWeight="800">
                        S1
                      </text>
                      <text x="292" y="244" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700" letterSpacing="0.1em">
                        SENSOR SUELO
                      </text>

                      <circle cx="492" cy="208" r="18" fill="none" stroke="#065f46" strokeWidth="1.5" className="asir-fine-pulse" />
                      <circle cx="492" cy="208" r="14" fill="#ffffff" stroke="#065f46" strokeWidth="2" />
                      <text x="492" y="212" textAnchor="middle" fill="#064e3b" fontSize="10" fontWeight="800">
                        S2
                      </text>
                      <text x="492" y="244" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700" letterSpacing="0.1em">
                        SENSOR CAUDAL
                      </text>
                    </g>
                  </svg>
                )}

                {/* 3. INFORME CON PRECIOS */}
                {sceneIndex === 2 && (
                  <div key="scene-2" className="space-y-2.5 py-2">
                    <div className="asir-fine-up-1 flex items-center justify-between border-b border-slate-300 pb-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-800">
                        Informe de costos · Campaña
                      </span>
                      <span className="border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700">
                        USD
                      </span>
                    </div>

                    <div className="asir-fine-up-1 flex items-center justify-between border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm">
                      <span className="font-semibold text-slate-800">Bomba, válvulas y tuberías</span>
                      <span className="font-mono font-bold text-slate-950">$ 4,850</span>
                    </div>

                    <div className="asir-fine-up-2 flex items-center justify-between border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm">
                      <span className="font-semibold text-slate-800">Sensores y nodos de campo</span>
                      <span className="font-mono font-bold text-slate-950">$ 2,340</span>
                    </div>

                    <div className="asir-fine-up-3 flex items-center justify-between border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm">
                      <span className="font-semibold text-slate-800">Instalación y calibración</span>
                      <span className="font-mono font-bold text-slate-950">$ 1,120</span>
                    </div>

                    <div className="asir-fine-up-4 flex items-center justify-between border border-emerald-950 bg-emerald-950 px-4 py-3 text-white">
                      <span className="text-xs font-bold uppercase tracking-wider">
                        Total estimado del informe
                      </span>
                      <span className="font-mono text-sm font-bold text-emerald-200 sm:text-base">
                        $ 8,310
                      </span>
                    </div>
                  </div>
                )}

                {/* 4. SENSORES MIDIENDO EN VIVO */}
                {sceneIndex === 3 && (
                  <div key="scene-3" className="grid grid-cols-1 gap-3.5 py-2 sm:grid-cols-3">
                    <div className="asir-fine-up-1 flex flex-col justify-between border border-slate-300 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                          Humedad suelo
                        </span>
                        <svg width="18" height="18" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="8" fill="none" stroke="#0369a1" strokeWidth="1.5" className="asir-fine-pulse" />
                          <circle cx="12" cy="12" r="4" fill="#0369a1" />
                        </svg>
                      </div>
                      <div className="my-3 border-t border-slate-100 pt-3">
                        <p className="font-mono text-2xl font-black text-slate-950">32.4%</p>
                        <p className="text-[11px] text-slate-500">Lectura a 20 cm</p>
                      </div>
                    </div>

                    <div className="asir-fine-up-2 flex flex-col justify-between border border-slate-300 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                          Caudal red
                        </span>
                        <svg width="18" height="18" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="8" fill="none" stroke="#065f46" strokeWidth="1.5" className="asir-fine-pulse" />
                          <circle cx="12" cy="12" r="4" fill="#065f46" />
                        </svg>
                      </div>
                      <div className="my-3 border-t border-slate-100 pt-3">
                        <p className="font-mono text-2xl font-black text-slate-950">18.6 m³/h</p>
                        <p className="text-[11px] text-slate-500">Flujo en línea</p>
                      </div>
                    </div>

                    <div className="asir-fine-up-3 flex flex-col justify-between border border-slate-300 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                          Clima y temp.
                        </span>
                        <svg width="18" height="18" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="8" fill="none" stroke="#1e293b" strokeWidth="1.5" className="asir-fine-pulse" />
                          <circle cx="12" cy="12" r="4" fill="#1e293b" />
                        </svg>
                      </div>
                      <div className="my-3 border-t border-slate-100 pt-3">
                        <p className="font-mono text-2xl font-black text-slate-950">22.8 °C</p>
                        <p className="text-[11px] text-slate-500">HR 66% · Campo</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUES A TODO EL ANCHO UNO DEBAJO DE OTRO */}
      <div className="w-full">
        {/* 1. BLOQUE VERDE A TODO ANCHO + TABLA DE CUADRÍCULA MARCADA */}
        <div className="w-full border-b border-emerald-900 bg-emerald-950 py-10 text-white sm:py-12">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 lg:grid-cols-12 lg:px-8">
            <div className="space-y-2 lg:col-span-5">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-300">
                Gestión por parcela · ASIR
              </span>
              <h2 className="text-xl font-black tracking-tight sm:text-2xl">
                Orden operativo en cada lote
              </h2>
              <p className="text-sm leading-relaxed text-emerald-100/85">
                Registra labores, insumos, avance y cierre de campaña manteniendo la trazabilidad de
                cada parcela.
              </p>
              <div className="pt-2">
                <a
                  href="#enfoque"
                  onClick={(e) => handleTabClick('enfoque', e)}
                  className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-300 transition hover:text-white"
                >
                  Explorar enfoque →
                </a>
              </div>
            </div>

            <div className="overflow-x-auto lg:col-span-7">
              <table className="w-full border-collapse border border-emerald-700/80 bg-emerald-900/35 text-left text-xs">
                <thead>
                  <tr className="bg-emerald-900/80 text-[10px] font-extrabold uppercase tracking-wider text-emerald-200">
                    <th className="border border-emerald-700/80 px-4 py-2.5">Parcela</th>
                    <th className="border border-emerald-700/80 px-4 py-2.5">Registro activo</th>
                    <th className="border border-emerald-700/80 px-4 py-2.5">Cobertura</th>
                    <th className="border border-emerald-700/80 px-4 py-2.5">Estado</th>
                  </tr>
                </thead>
                <tbody className="text-emerald-50">
                  <tr>
                    <td className="border border-emerald-800/80 px-4 py-2.5 font-bold">Lote A-04</td>
                    <td className="border border-emerald-800/80 px-4 py-2.5">Labores e insumos de campaña</td>
                    <td className="border border-emerald-800/80 px-4 py-2.5 font-mono">18.4 ha</td>
                    <td className="border border-emerald-800/80 bg-emerald-900/50 px-4 py-2.5 font-bold text-emerald-300">
                      Al día
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-emerald-800/80 px-4 py-2.5 font-bold">Lote B-09</td>
                    <td className="border border-emerald-800/80 px-4 py-2.5">Programación y avance de campo</td>
                    <td className="border border-emerald-800/80 px-4 py-2.5 font-mono">24.0 ha</td>
                    <td className="border border-emerald-800/80 bg-emerald-900/50 px-4 py-2.5 font-bold text-emerald-300">
                      En curso
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-emerald-800/80 px-4 py-2.5 font-bold">Lote C-02</td>
                    <td className="border border-emerald-800/80 px-4 py-2.5">Cierre y comparación histórica</td>
                    <td className="border border-emerald-800/80 px-4 py-2.5 font-mono">11.2 ha</td>
                    <td className="border border-emerald-800/80 bg-emerald-900/50 px-4 py-2.5 font-bold text-emerald-300">
                      Sincronizado
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 2. BLOQUE BLANCO A TODO ANCHO + TABLA HORIZONTAL LIMPIA SIN LÍNEAS VERTICALES */}
        <div className="w-full border-b border-slate-200 bg-white py-10 text-slate-900 sm:py-12">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 lg:grid-cols-12 lg:px-8">
            <div className="space-y-2 lg:col-span-5">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-500">
                Arquitectura y modelo
              </span>
              <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                Estructura clara para crecer
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Diseñado para acompañar operaciones en expansión con criterios consistentes entre
                campañas y equipos.
              </p>
              <div className="pt-2">
                <a
                  href="#nosotros"
                  onClick={(e) => handleTabClick('nosotros', e)}
                  className="inline-block text-xs font-extrabold uppercase tracking-wider text-slate-900 transition hover:text-emerald-800"
                >
                  Conocer más →
                </a>
              </div>
            </div>

            <div className="overflow-x-auto lg:col-span-7">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-slate-900 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                    <th className="py-2.5 pr-4">Componente</th>
                    <th className="px-4 py-2.5">Función principal</th>
                    <th className="py-2.5 pl-4 text-right">Nivel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  <tr>
                    <td className="py-3 pr-4 font-black text-slate-950">01 · Base por lote</td>
                    <td className="px-4 py-3 text-slate-600">Unidad operativa y registro estructurado</td>
                    <td className="py-3 pl-4 text-right font-mono text-[11px] font-bold uppercase text-emerald-900">
                      Multiparcelar
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-black text-slate-950">02 · Historial de ciclo</td>
                    <td className="px-4 py-3 text-slate-600">Memoria comparativa entre campañas</td>
                    <td className="py-3 pl-4 text-right font-mono text-[11px] font-bold uppercase text-emerald-900">
                      Continuo
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-black text-slate-950">03 · Proyección territorial</td>
                    <td className="px-4 py-3 text-slate-600">Expansión hacia nuevos valles y mercados</td>
                    <td className="py-3 pl-4 text-right font-mono text-[11px] font-bold uppercase text-emerald-900">
                      Nacional / Global
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 3. BLOQUE AZUL A TODO ANCHO + ANIMACIÓN */}
        <div className="w-full bg-sky-950 py-10 text-white sm:py-12">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 lg:grid-cols-12 lg:px-8">
            <div className="space-y-2 lg:col-span-5">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
                Capa conectada · ASIR IO
              </span>
              <h2 className="text-xl font-black tracking-tight sm:text-2xl">
                Sensores, clima y telemetría
              </h2>
              <p className="text-sm leading-relaxed text-sky-100/85">
                Integra señales de campo, válvulas, lectura ambiental y seguimiento conectado como
                capa complementaria.
              </p>
              <div className="pt-2">
                <a
                  href="#productos"
                  onClick={(e) => handleTabClick('productos', e)}
                  className="inline-block text-xs font-extrabold uppercase tracking-wider text-sky-300 transition hover:text-white"
                >
                  Ver ASIR IO →
                </a>
              </div>
            </div>

            <div className="border border-sky-800 bg-sky-900/45 p-3 lg:col-span-7">
              <svg
                viewBox="0 0 460 112"
                className="h-26 w-full"
                role="img"
                aria-label="Animación formal de nodos, clima y telemetría en ASIR IO"
              >
                <line
                  x1="76"
                  y1="54"
                  x2="384"
                  y2="54"
                  stroke="#7dd3fc"
                  strokeWidth="1.8"
                  className="asir-fine-flow"
                />

                <circle cx="76" cy="54" r="15" fill="none" stroke="#38bdf8" strokeWidth="1.5" className="asir-fine-pulse" />
                <circle cx="76" cy="54" r="9" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                <text x="76" y="88" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="800" letterSpacing="0.1em">
                  SENSORES
                </text>

                <circle cx="230" cy="54" r="15" fill="none" stroke="#7dd3fc" strokeWidth="1.5" className="asir-fine-pulse" />
                <circle cx="230" cy="54" r="9" fill="#0369a1" stroke="#ffffff" strokeWidth="1.5" />
                <text x="230" y="88" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="800" letterSpacing="0.1em">
                  CLIMA
                </text>

                <circle cx="384" cy="54" r="15" fill="none" stroke="#bae6fd" strokeWidth="1.5" className="asir-fine-pulse" />
                <circle cx="384" cy="54" r="9" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.5" />
                <text x="384" y="88" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="800" letterSpacing="0.1em">
                  TELEMETRÍA
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}