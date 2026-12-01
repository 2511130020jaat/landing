import type { TabId } from '../data/landingData';

interface FooterProps {
  onSelectTab: (tab: TabId) => void;
  onOpenLogin: () => void;
  onOpenAsirLogin?: () => void;
  onOpenAsirIoLogin?: () => void;
}

const ASIR_LOGIN_URL = 'https://campoproyecto-production.up.railway.app?from=landing';
// Reemplaza por la URL real de inicio de sesión de ASIR IO cuando la tengas
const ASIR_IO_LOGIN_URL = 'https://ioproyecto-production.up.railway.app?from=landing';

export function Footer({
  onSelectTab,
  onOpenLogin,
  onOpenAsirLogin,
  onOpenAsirIoLogin,
}: FooterProps) {
  const handleTabNav = (tab: TabId, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onSelectTab(tab);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleAsirLoginClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onOpenAsirLogin) {
      onOpenAsirLogin();
      return;
    }
    window.location.assign(ASIR_LOGIN_URL);
  };

  const handleAsirIoLoginClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onOpenAsirIoLogin) {
      onOpenAsirIoLogin();
      return;
    }
    window.location.assign(ASIR_IO_LOGIN_URL);
  };

  return (
    <footer className="w-full border-t border-slate-800/90 bg-[#05080c] text-slate-200">
      <div className="mx-auto w-full max-w-7xl px-5 py-8 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-5 w-5 bg-emerald-600" />
            <div>
              <span className="block text-sm font-black tracking-wider text-white">
                ASIR
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                Agro sin riesgo
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border-b border-white/10 py-7 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2.5">
            <p className="font-bold text-white">Plataforma</p>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a href="#home" onClick={(e) => handleTabNav('home', e)} className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#nosotros" onClick={(e) => handleTabNav('nosotros', e)} className="hover:text-white">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#enfoque" onClick={(e) => handleTabNav('enfoque', e)} className="hover:text-white">
                  Enfoque (7 etapas)
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold text-white">Soluciones</p>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a href="#productos" onClick={(e) => handleTabNav('productos', e)} className="hover:text-white">
                  Productos · ASIR y ASIR IO
                </a>
              </li>
              <li>
                <a href="#alcance" onClick={(e) => handleTabNav('alcance', e)} className="hover:text-white">
                  Alcance Nacional e Internacional
                </a>
              </li>
              <li>
                <a href="#noticias" onClick={(e) => handleTabNav('noticias', e)} className="hover:text-white">
                  Noticias y avances
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold text-white">Productos</p>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a
                  href={ASIR_LOGIN_URL}
                  onClick={handleAsirLoginClick}
                  className="hover:text-white"
                >
                  ASIR
                </a>
              </li>
              <li>
                <a
                  href={ASIR_IO_LOGIN_URL}
                  onClick={handleAsirIoLoginClick}
                  className="hover:text-white"
                >
                  ASIR IO
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:text-right">
            <p className="font-bold text-white">Acceso al sistema</p>
            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              <button
                type="button"
                onClick={onOpenLogin}
                className="cursor-pointer rounded-full border border-emerald-700/80 bg-emerald-950/90 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-900"
              >
                Iniciar sesión
              </button>

              <a
                href="#productos"
                onClick={(e) => handleTabNav('productos', e)}
                className="rounded-full border border-sky-700/80 bg-sky-950/90 px-4 py-2 text-xs font-bold text-white transition hover:bg-sky-900"
              >
                Explorar ASIR IO
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-5 text-[11px] text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 ASIR · Agro Sin Riesgo</p>
          <div className="flex flex-wrap items-center gap-5 text-slate-200">
            <a href="#terminos" onClick={(e) => e.preventDefault()} className="hover:underline">
              Términos de uso
            </a>
            <a href="#privacidad" onClick={(e) => e.preventDefault()} className="hover:underline">
              Política de privacidad
            </a>
            <a href="#lineamientos" onClick={(e) => e.preventDefault()} className="hover:underline">
              Lineamientos del sistema
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}