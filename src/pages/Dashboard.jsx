import { Link } from 'react-router-dom';
import { Package, Files, ReceiptText, ArrowUpRight, Plus, UploadCloud } from 'lucide-react';
import useStore from '../hooks/useStore';
import { K } from '../utils/storage';
import { Header } from '../components/UI';
export default function Dashboard() {
  const [p] = useStore(K.products, []),
    [d] = useStore(K.documents, []),
    [c] = useStore(K.commercial, []);
  const cards = [
    [p.length, 'Productos', Package, '/inventario'],
    [d.length, 'Archivos', Files, '/archivos'],
    [c.length, 'Cotizaciones y facturas', ReceiptText, '/comprobantes'],
  ];
  const recent = [
    ...p.map((x) => ({ ...x, kind: 'Producto' })),
    ...d.map((x) => ({ ...x, kind: 'Archivo' })),
    ...c.map((x) => ({ ...x, name: x.reference, kind: x.type })),
  ]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);
  return (
    <>
      <Header
        eyebrow="Resumen general"
        title="Dashboard"
        text="Toda la información principal, ordenada en un solo lugar."
      />
      <div className="metrics">
        {cards.map(([n, l, I, to]) => (
          <Link to={to} className="metric" key={l}>
            <span>
              <I />
            </span>
            <div>
              <small>{l}</small>
              <strong>{n}</strong>
            </div>
            <ArrowUpRight />
          </Link>
        ))}
      </div>
      <div className="dash-grid">
        <section className="panel">
          <h2>Acciones rápidas</h2>
          <div className="quick">
            <Link to="/inventario">
              <Plus />
              <strong>Nuevo producto</strong>
            </Link>
            <Link to="/archivos">
              <UploadCloud />
              <strong>Subir archivo</strong>
            </Link>
            <Link to="/comprobantes">
              <ReceiptText />
              <strong>Nueva cotización o factura</strong>
            </Link>
          </div>
        </section>
        <section className="panel">
          <h2>Actividad reciente</h2>
          {recent.length ? (
            <ul className="recent">
              {recent.map((x) => (
                <li key={x.id}>
                  <span>{x.kind}</span>
                  <strong>{x.name}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">La actividad aparecerá al crear registros.</p>
          )}
        </section>
      </div>
    </>
  );
}
