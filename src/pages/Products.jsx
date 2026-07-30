import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, FileText, Plus, Search, Trash2 } from 'lucide-react';
import useStore from '../hooks/useStore';
import { K } from '../utils/storage';
import { money, date } from '../utils/format';
import { csv, word, pdf } from '../utils/export';
import { useApp } from '../context/AppContext';
import { Button, Modal, Empty, Header } from '../components/UI';

const createEmptyProduct = () => ({
  name: '',
  category: '',
  type: '',
  sizes: [],
  price: '',
  quantity: '',
  description: '',
});

function normalizeSizes(value) {
  if (Array.isArray(value)) {
    return value
      .map(String)
      .map((size) => size.trim())
      .filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((size) => size.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeProduct(product, index) {
  const createdAt =
    product?.createdAt && !Number.isNaN(Date.parse(product.createdAt))
      ? product.createdAt
      : new Date(0).toISOString();

  return {
    id: product?.id || `legacy-product-${index}`,
    name: String(product?.name ?? ''),
    category: String(product?.category ?? ''),
    type: String(product?.type ?? ''),
    sizes: normalizeSizes(product?.sizes ?? product?.tallas),
    price: product?.price ?? '',
    quantity: product?.quantity ?? '',
    description: String(product?.description ?? ''),
    createdAt,
  };
}

export default function Products() {
  const [storedProducts, setStoredProducts] = useStore(K.products, []);
  const products = useMemo(
    () => (Array.isArray(storedProducts) ? storedProducts : []).map(normalizeProduct),
    [storedProducts],
  );
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const { notify } = useApp();

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products
      .filter((product) => JSON.stringify(product).toLowerCase().includes(term))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [products, query]);

  const save = (form) => {
    const name = form.name.trim();
    if (!name) return notify('error', 'El nombre del producto es obligatorio.');
    if (form.price === '' || Number.isNaN(Number(form.price))) {
      return notify('error', 'Ingresa un precio válido.');
    }
    if (Number(form.price) < 0) return notify('error', 'El precio no puede ser negativo.');
    if (form.quantity === '' || !Number.isInteger(Number(form.quantity))) {
      return notify('error', 'La cantidad debe ser un número entero.');
    }
    if (Number(form.quantity) < 0) {
      return notify('error', 'La cantidad no puede ser negativa.');
    }

    const product = {
      ...form,
      name,
      sizes: normalizeSizes(form.sizes),
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setStoredProducts([...products, product]);
    setOpen(false);
    notify('success', 'Producto guardado correctamente.');
  };

  const selectedRows = visible
    .filter((product) => selected.includes(product.id))
    .map((product) => ({
      producto: product.name,
      categoria: product.category,
      tipo: product.type,
      tallas: product.sizes.join(', '),
      precio: product.price,
      cantidad: product.quantity,
      descripcion: product.description,
    }));

  const exportSelected = (exporter, label) => {
    if (!selectedRows.length) {
      notify('warning', 'Selecciona al menos un producto antes de exportar.');
      return;
    }
    exporter(selectedRows);
    notify('success', `Productos seleccionados exportados a ${label}.`);
  };

  const removeProduct = (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    setStoredProducts(products.filter((product) => product.id !== id));
    setSelected((current) => current.filter((selectedId) => selectedId !== id));
    notify('success', 'Producto eliminado correctamente.');
  };

  const allVisibleSelected =
    visible.length > 0 && visible.every((product) => selected.includes(product.id));

  return (
    <>
      <Header
        eyebrow="Gestión de existencias"
        title="Inventario de productos"
        text="Selecciona productos específicos para exportarlos."
      >
        <Button icon={Plus} onClick={() => setOpen(true)}>
          Nuevo producto
        </Button>
      </Header>

      <div className="toolbar">
        <div className="search">
          <Search />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar producto..."
          />
        </div>
        <Button
          variant="soft"
          icon={Download}
          onClick={() => exportSelected(csv, 'Excel/CSV')}
        >
          Excel
        </Button>
        <Button variant="soft" icon={FileText} onClick={() => exportSelected(word, 'Word')}>
          Word
        </Button>
        <Button variant="soft" icon={FileText} onClick={() => exportSelected(pdf, 'PDF')}>
          PDF
        </Button>
      </div>

      <section className="table-card">
        {visible.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>
                    <input
                      aria-label="Seleccionar todos los productos visibles"
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={(event) => {
                        const visibleIds = visible.map((product) => product.id);
                        setSelected(
                          event.target.checked
                            ? [...new Set([...selected, ...visibleIds])]
                            : selected.filter((id) => !visibleIds.includes(id)),
                        );
                      }}
                    />
                  </th>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Tallas</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <input
                        aria-label={`Seleccionar ${product.name}`}
                        type="checkbox"
                        checked={selected.includes(product.id)}
                        onChange={(event) =>
                          setSelected(
                            event.target.checked
                              ? [...selected, product.id]
                              : selected.filter((id) => id !== product.id),
                          )
                        }
                      />
                    </td>
                    <td>
                      <strong>{product.name || 'Producto sin nombre'}</strong>
                      <small>{product.description || 'Sin descripción'}</small>
                    </td>
                    <td>
                      <span className="tag">{product.category || 'Sin categoría'}</span>
                    </td>
                    <td>{product.sizes.length ? product.sizes.join(', ') : '—'}</td>
                    <td>{money(product.price)}</td>
                    <td>{product.quantity || 0}</td>
                    <td>{date(product.createdAt)}</td>
                    <td>
                      <button
                        className="danger"
                        onClick={() => removeProduct(product.id)}
                        aria-label={`Eliminar ${product.name}`}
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
          <Empty title="No hay productos" text="Crea el primer producto para comenzar." />
        )}
      </section>

      <Modal open={open} title="Nuevo producto" onClose={() => setOpen(false)}>
        <ProductForm save={save} cancel={() => setOpen(false)} notify={notify} />
      </Modal>
    </>
  );
}

function ProductForm({ save, cancel, notify }) {
  const [form, setForm] = useState(createEmptyProduct);
  const [size, setSize] = useState('');
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const addSize = () => {
    const values = size
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);
    if (!values.length) return notify('error', 'Escribe una talla antes de añadirla.');
    const unique = values.filter(
      (value) => !form.sizes.some((current) => current.toLowerCase() === value.toLowerCase()),
    );
    if (!unique.length) return notify('warning', 'Las tallas indicadas ya fueron añadidas.');
    setForm({ ...form, sizes: [...form.sizes, ...unique] });
    setSize('');
    notify('info', `${unique.length} talla(s) añadida(s) al producto.`);
  };

  const generateDescription = () => {
    if (!form.name.trim())
      return notify('error', 'Escribe el nombre antes de generar la descripción.');
    const parts = [
      form.name.trim(),
      form.category && `categoría ${form.category}`,
      form.type && `tipo ${form.type}`,
      form.sizes.length > 0 && `tallas ${form.sizes.join(', ')}`,
      form.price !== '' && `precio ${form.price}`,
      form.quantity !== '' && `cantidad ${form.quantity}`,
    ].filter(Boolean);
    setForm({ ...form, description: parts.join(' · ') });
    notify('success', 'Descripción generada según los datos ingresados.');
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save(form);
      }}
    >
      <div className="form-grid">
        <label className="field">
          <span>Producto *</span>
          <input name="name" value={form.name} onChange={change} />
        </label>
        <label className="field">
          <span>Categoría</span>
          <input name="category" value={form.category} onChange={change} />
        </label>
        <label className="field">
          <span>Tipo</span>
          <input name="type" value={form.type} onChange={change} />
        </label>
        <label className="field">
          <span>Precio *</span>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={change}
          />
        </label>
        <label className="field">
          <span>Cantidad *</span>
          <input
            name="quantity"
            type="number"
            min="0"
            step="1"
            value={form.quantity}
            onChange={change}
          />
        </label>
      </div>
      <label className="field">
        <span>Tallas múltiples</span>
        <div className="size-input">
          <input
            value={size}
            onChange={(event) => setSize(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                addSize();
              }
            }}
            placeholder="Ejemplo: S, M, L o 38, 40"
          />
          <button type="button" onClick={addSize}>
            Añadir
          </button>
        </div>
      </label>
      <div className="chips">
        {form.sizes.map((item) => (
          <span key={item}>
            {item}
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, sizes: form.sizes.filter((current) => current !== item) })
              }
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <label className="field">
        <span>Descripción</span>
        <textarea name="description" value={form.description} onChange={change} />
      </label>
      <div className="form-actions">
        <Button type="button" variant="soft" onClick={generateDescription}>
          Generar descripción
        </Button>
        <div>
          <Button type="button" variant="ghost" onClick={cancel}>
            Cancelar
          </Button>
          <Button type="submit">Guardar</Button>
        </div>
      </div>
    </form>
  );
}
