import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Search, Paperclip, Trash2 } from 'lucide-react';
import useStore from '../hooks/useStore';
import { K } from '../utils/storage';
import { date } from '../utils/format';
import { useApp } from '../context/AppContext';
import { Button, Modal, Empty, Header } from '../components/UI';
export default function Commercial() {
  const [items, setItems] = useStore(K.commercial, []);
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [open, setOpen] = useState(false);
  const { notify } = useApp();
  const visible = useMemo(
    () =>
      items
        .filter((x) => JSON.stringify(x).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [items, q],
  );
  const save = (f) => {
    if (!f.reference.trim()) return notify('error', 'La referencia es obligatoria.');
    setItems([
      ...items,
      { ...f, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
    ]);
    setOpen(false);
    notify('success', `${f.type} guardada correctamente.`);
  };
  return (
    <>
      <Header
        eyebrow="Documentos comerciales"
        title="Cotizaciones y facturas"
        text="Sube el archivo correspondiente y organízalo por categoría."
      >
        <Button icon={Plus} onClick={() => setOpen(true)}>
          Nuevo documento
        </Button>
      </Header>
      <div className="toolbar">
        <div className="search">
          <Search />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar factura o cotización..."
          />
        </div>
      </div>
      <section className="table-card">
        {visible.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Referencia</th>
                  <th>Archivo</th>
                  <th>Descripción</th>
                  <th>Fecha</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {visible.map((x) => (
                  <tr key={x.id}>
                    <td>
                      <span className="tag">{x.type}</span>
                    </td>
                    <td>
                      <strong>{x.reference}</strong>
                    </td>
                    <td>
                      {x.fileName ? (
                        <span>
                          <Paperclip size={13} /> {x.fileName}
                        </span>
                      ) : (
                        'Sin archivo'
                      )}
                    </td>
                    <td>{x.description || '—'}</td>
                    <td>{date(x.createdAt)}</td>
                    <td>
                      <button
                        className="danger"
                        onClick={() => {
                          if (confirm('¿Eliminar este documento?')) {
                            setItems(items.filter((i) => i.id !== x.id));
                            notify('success', 'Documento eliminado.');
                          }
                        }}
                      >
                        <Trash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty
            title="Sin cotizaciones ni facturas"
            text="Crea un documento y adjunta su archivo."
          />
        )}
      </section>
      <Modal open={open} title="Nueva cotización o factura" onClose={() => setOpen(false)}>
        <CommercialForm save={save} cancel={() => setOpen(false)} notify={notify} />
      </Modal>
    </>
  );
}
function CommercialForm({ save, cancel, notify }) {
  const [f, setF] = useState({
    type: 'Cotización',
    reference: '',
    description: '',
    fileName: '',
  });
  const file = (e) => {
    const x = e.target.files[0];
    if (!x) return notify('error', 'No se seleccionó un archivo.');
    setF({ ...f, fileName: x.name });
    notify('info', 'Archivo adjuntado correctamente.');
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(f);
      }}
    >
      <label className="field">
        <span>Categoría</span>
        <select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>
          <option>Cotización</option>
          <option>Factura</option>
          <option>Comprobante</option>
        </select>
      </label>
      <label className="field">
        <span>Referencia *</span>
        <input
          value={f.reference}
          onChange={(e) => setF({ ...f, reference: e.target.value })}
        />
      </label>
      <label className="field">
        <span>Adjuntar archivo</span>
        <input type="file" onChange={file} />
      </label>
      <label className="field">
        <span>Descripción</span>
        <textarea
          value={f.description}
          onChange={(e) => setF({ ...f, description: e.target.value })}
        />
      </label>
      <div className="form-actions">
        <span />
        <div>
          <Button type="button" variant="ghost" onClick={cancel}>
            Cancelar
          </Button>
          <Button>Guardar</Button>
        </div>
      </div>
    </form>
  );
}
