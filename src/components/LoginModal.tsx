import { useState, type FormEvent } from 'react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setMessage('Ingresa tu correo o usuario institucional de ASIR.');
      return;
    }
    setMessage(
      `Acceso preparado para ${email.trim()}. Conecta aquí la ruta o URL oficial de tu aplicación ASIR.`
    );
  };

  const handleClose = () => {
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Acceso a plataforma
            </span>
            <h2 id="login-modal-title" className="mt-1 text-2xl font-bold text-stone-950">
              Iniciar sesión en ASIR
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full px-2.5 py-1 text-sm font-semibold text-stone-500 hover:bg-stone-100 hover:text-stone-900"
            aria-label="Cerrar ventana"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="asir-email" className="block text-xs font-semibold text-stone-700">
              Correo o usuario
            </label>
            <input
              id="asir-email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operaciones@asir.pe"
              className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:border-emerald-900 focus:ring-2 focus:ring-emerald-900/15"
            />
          </div>

          <div>
            <label
              htmlFor="asir-password"
              className="block text-xs font-semibold text-stone-700"
            >
              Contraseña
            </label>
            <input
              id="asir-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:border-emerald-900 focus:ring-2 focus:ring-emerald-900/15"
            />
          </div>

          {message && (
            <div className="rounded-xl border border-emerald-900/20 bg-emerald-50 p-3 text-xs text-emerald-950">
              {message}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-full bg-emerald-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-900"
            >
              Continuar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}