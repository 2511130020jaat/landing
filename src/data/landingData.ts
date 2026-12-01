export type TabId = 'home' | 'nosotros' | 'enfoque' | 'productos' | 'alcance' | 'noticias';

export interface NavTabItem {
  id: TabId;
  label: string;
}

export interface StageItem {
  id: number;
  title: string;
  shortLabel: string;
  summary: string;
  parcelFocus: string;
}

export interface NewsItem {
  id: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
}

export const NAV_TABS: NavTabItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'enfoque', label: 'Enfoque' },
  { id: 'productos', label: 'Productos' },
  { id: 'alcance', label: 'Alcance' },
  { id: 'noticias', label: 'Noticias' },
];

export const STAGES: StageItem[] = [
  {
    id: 1,
    title: '01 · Levantamiento parcelario',
    shortLabel: 'Parcelas',
    summary:
      'Delimitación precisa de lotes, cuarteles y unidades productivas dentro de cada fundo o zona agrícola.',
    parcelFocus: 'Mapa base multiparcelar con trazabilidad por lote y campaña.',
  },
  {
    id: 2,
    title: '02 · Monitoreo de campo',
    shortLabel: 'Campo',
    summary:
      'Registro ordenado de variables agronómicas, observaciones técnicas y novedades por parcela.',
    parcelFocus: 'Historial operativo centralizado sin dispersión entre hojas sueltas.',
  },
  {
    id: 3,
    title: '03 · Control hídrico y riego',
    shortLabel: 'Riego',
    summary:
      'Seguimiento de turnos, volúmenes y programación de riego adaptada a la realidad de cada bloque.',
    parcelFocus: 'Eficiencia del agua y respuesta rápida ante cambios de humedad.',
  },
  {
    id: 4,
    title: '04 · Labores y cuadrillas',
    shortLabel: 'Labores',
    summary:
      'Coordinación de tareas agrícolas, aplicaciones, cosecha y asignación de recursos por lote.',
    parcelFocus: 'Visibilidad diaria de avance y cumplimiento en campo.',
  },
  {
    id: 5,
    title: '05 · Trazabilidad y costos',
    shortLabel: 'Costos',
    summary:
      'Vinculación de insumos, horas y actividades directamente a cada parcela para medir rentabilidad real.',
    parcelFocus: 'Comparación objetiva entre sectores, cultivos y ciclos.',
  },
  {
    id: 6,
    title: '06 · Lectura operativa y alertas',
    shortLabel: 'Alertas',
    summary:
      'Detección temprana de desvíos críticos para tomar decisiones antes de que afecten el rendimiento.',
    parcelFocus: 'Priorización clara de lo que requiere atención inmediata.',
  },
  {
    id: 7,
    title: '07 · Cierre y planificación',
    shortLabel: 'Plan',
    summary:
      'Evaluación de resultados por campaña y proyección de la siguiente etapa con criterio técnico.',
    parcelFocus: 'Mejora continua entre campañas agrícolas.',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'arona-canete',
    tag: 'Caso de referencia',
    date: 'Valle de Cañete',
    title: 'Gestión multiparcelar estructurada en Sociedad Agrícola Arona',
    excerpt:
      'Ordenamiento operativo, trazabilidad por lote y seguimiento centralizado en campo como referencia real para escalar a nuevas zonas productivas.',
  },
  {
    id: 'separacion-asir-io',
    tag: 'Arquitectura',
    date: 'Plataforma',
    title: 'Separación clara entre la experiencia ASIR y el núcleo ASIR IO',
    excerpt:
      'Cada capa cumple un rol definido para mantener la gestión agrícola ágil mientras crece la capacidad de conectividad y automatización.',
  },
  {
    id: 'expansion-regional',
    tag: 'Alcance',
    date: 'Perú · Proyección global',
    title: 'Diseño listo para crecer desde los valles del Perú hacia nuevos mercados',
    excerpt:
      'Estructura preparada para adaptarse a distintos cultivos, escalas de parcelas y entornos productivos internacionales.',
  },
];