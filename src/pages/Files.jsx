import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { UploadCloud, Search, File, Trash2 } from 'lucide-react';
import useStore from '../hooks/useStore';
import { K } from '../utils/storage';
import { date, size } from '../utils/format';
import { useApp } from '../context/AppContext';
import { Empty, Header } from '../components/UI';
export default function Files() {
  const [docs, setDocs] = useStore(K.documents, []);
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [category, setCategory] = useState('Otro');
  const input = useRef();
  const { notify } = useApp();
  const visible = useMemo(
    () =>
      docs
        .filter((x) => x.name.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [docs, q],
  );
  const upload = (e) => {
    const fs = [...e.target.files];
    if (!fs.length) return notify('error', 'No se seleccionó ningún archivo.');
    const next = fs.map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      type: f.type || 'Desconocido',
      size: f.size,
      category,
      createdAt: new Date().toISOString(),
    }));
    setDocs([...docs, ...next]);
    notify('success', `${next.length} archivo(s) registrado(s) correctamente.`);
    e.target.value = '';
  };
  return (
    <>
      <Header
        eyebrow="Biblioteca digital"
        title="Inventario de archivos"
        text="Admite cualquier archivo y lo organiza por categoría y fecha."
      />
      <section className="upload" onClick={() => input.current.click()}>
        <UploadCloud />
        <div>
          <strong>Seleccionar cualquier tipo de archivo</strong>
          <p>Se registrará con su nombre, tipo, tamaño, categoría y fecha.</p>
        </div>
        <input hidden multiple type="file" ref={input} onChange={upload} />
      </section>
      <div className="toolbar">
        <div className="search">
          <Search />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar archivo..."
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Factura</option>
          <option>Cotización</option>
          <option>Comprobante</option>
          <option>Otro</option>
        </select>
      </div>
      <div className="file-grid">
        {visible.length ? (
          visible.map((d) => (
            <article className="file-card" key={d.id}>
              <header>
                <span>
                  <File />
                </span>
                <button
                  className="danger"
                  onClick={() => {
                    if (confirm('¿Eliminar este archivo?')) {
                      setDocs(docs.filter((x) => x.id !== d.id));
                      notify('success', 'Archivo eliminado.');
                    }
                  }}
                >
                  <Trash2 />
                </button>
              </header>
              <strong title={d.name}>{d.name}</strong>
              <span className="tag">{d.category}</span>
              <footer>
                <small>{size(d.size)}</small>
                <small>{date(d.createdAt)}</small>
              </footer>
            </article>
          ))
        ) : (
          <div className="wide">
            <Empty
              title="No hay archivos"
              text="Selecciona cualquier archivo para guardarlo ordenadamente."
            />
          </div>
        )}
      </div>
    </>
  );
}
