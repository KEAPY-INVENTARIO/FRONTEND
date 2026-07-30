import { Link } from 'react-router-dom';
import { ArrowRight, Package, Files, ShieldCheck } from 'lucide-react';
export default function Home() {
  return (
    <main className="landing">
      <nav>
        <div>
          <img
            src="/assets/images/logo.png"
            alt="Logo"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <strong>INVENTARIO-KEAPY</strong>
        </div>
        <Link className="btn outline" to="/login">
          Iniciar sesión
        </Link>
      </nav>
      <section>
        <span className="badge">Organización para cualquier negocio</span>
        <h1>
          Tu inventario.
          <br />
          <em>Claro, rápido y ordenado.</em>
        </h1>
        <p>
          Productos, archivos, cotizaciones y facturas desde una interfaz simple y adaptable.
        </p>
        <Link className="btn light" to="/login">
          Comenzar ahora <ArrowRight />
        </Link>
        <footer>
          <span>
            <Package />
            Productos
          </span>
          <span>
            <Files />
            Documentos
          </span>
          <span>
            <ShieldCheck />
            Organización
          </span>
        </footer>
      </section>
    </main>
  );
}
