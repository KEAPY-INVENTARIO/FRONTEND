import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  LayoutDashboard,
  Package,
  Files,
  ReceiptText,
  UserRound,
  Info,
  LogOut,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { K, read } from '../utils/storage';
const links = [
  ['/dashboard', 'Dashboard', LayoutDashboard],
  ['/inventario', 'Productos', Package],
  ['/archivos', 'Archivos', Files],
  ['/comprobantes', 'Cotizaciones y facturas', ReceiptText],
  ['/perfil', 'Perfil', UserRound],
  ['/acerca', 'Ver más', Info],
];
export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const { logout, notify } = useApp();
  const nav = useNavigate();
  const search = (e) => {
    e.preventDefault();
    const term = q.trim().toLowerCase();
    if (!term) {
      notify('warning', 'Escribe algo para buscar.');
      return;
    }
    const maps = [
      [K.products, '/inventario', 'productos'],
      [K.documents, '/archivos', 'archivos'],
      [K.commercial, '/comprobantes', 'cotizaciones o facturas'],
    ];
    const match = maps.find(([k]) =>
      read(k, []).some((x) => JSON.stringify(x).toLowerCase().includes(term)),
    );
    if (match) {
      nav(`${match[1]}?q=${encodeURIComponent(q)}`);
      notify('success', `Se encontraron coincidencias en ${match[2]}.`);
    } else notify('error', 'No se encontraron resultados con ese término.');
  };
  return (
    <div className="shell">
      <header className="top">
        <div className="brand">
          <button className="icon mobile" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <b>K</b>
          <div>
            <strong>INVENTARIO-KEAPY</strong>
            <small>Gestión inteligente</small>
          </div>
        </div>
        <form className="global-search" onSubmit={search}>
          <Search size={17} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar en todo el sistema..."
          />
          <button>Buscar</button>
        </form>
      </header>
      <aside className={`side ${open ? 'open' : ''}`}>
        <div className="side-mobile">
          <strong>Menú</strong>
          <button className="icon" onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>
        <span className="side-label">Navegación</span>
        <nav>
          {links.map(([to, l, I]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>
              <I size={19} />
              {l}
            </NavLink>
          ))}
        </nav>
        <button className="logout" onClick={logout}>
          <LogOut size={19} />
          Cerrar sesión
        </button>
      </aside>
      {open && <button className="scrim" onClick={() => setOpen(false)} />}
      <main className="content">{children}</main>
    </div>
  );
}
