import { useState } from 'react';

export type SectionTabId =
  | 'home'
  | 'nosotros'
  | 'enfoque'
  | 'productos'
  | 'alcance'
  | 'noticias';

interface NavbarProps {
  activeTab: SectionTabId;
  onSelectTab: (tab: SectionTabId) => void;
  onOpenLogin: () => void;
}

interface NavItem {
  id: SectionTabId;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'enfoque', label: 'Enfoque' },
  { id: 'productos', label: 'Productos' },
  { id: 'alcance', label: 'Alcance' },
  { id: 'noticias', label: 'Noticias' },
];

export function Navbar({ activeTab, onSelectTab, onOpenLogin }: NavbarProps) {
  const [logoError, setLogoError] = useState<boolean>(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-3 text-left"
        >
          {logoError ? (
            <span className="text-base font-black tracking-wider text-emerald-950">
              ASIR
            </span>
          ) : (
            <img
              src="/logo-asir.png"
              alt="Logo ASIR"
              onError={() => setLogoError(true)}
              className="h-10 w-10 shrink-0 object-contain"
            />
          )}
          <span className="flex flex-col leading-none">
            <span className="text-base font-black tracking-tight text-stone-950">ASIR</span>
            <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-800">
              Agro Sin Riesgo
            </span>
          </span>
        </button>

        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={
                  isActive
                    ? 'rounded-full bg-emerald-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition sm:px-4 sm:text-sm'
                    : 'rounded-full px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-950 sm:px-3.5 sm:text-sm'
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenLogin}
          className="shrink-0 rounded-full border border-emerald-950/20 bg-emerald-950/[0.04] px-4 py-2 text-xs font-semibold text-emerald-950 backdrop-blur-xs transition hover:border-emerald-950 hover:bg-emerald-950 hover:text-white sm:text-sm"
        >
          Iniciar sesión
        </button>
      </div>
    </header>
  );
}