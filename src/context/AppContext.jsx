import { createContext, useContext, useState } from 'react';
import { K, read, write } from '../utils/storage';
const C = createContext(null);
export function AppProvider({ children }) {
  const [user, setUser] = useState(() => read(K.session, null));
  const [toasts, setToasts] = useState([]);
  const notify = (type, message) => {
    const id = crypto.randomUUID();
    setToasts((t) => [...t, { id, type, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };
  const close = (id) => setToasts((t) => t.filter((x) => x.id !== id));
  const login = (email) => {
    const u = { email };
    write(K.session, u);
    setUser(u);
    notify('success', 'Sesión iniciada correctamente.');
  };
  const logout = () => {
    localStorage.removeItem(K.session);
    setUser(null);
    notify('info', 'Sesión cerrada correctamente.');
  };
  return (
    <C.Provider value={{ user, login, logout, notify }}>
      {children}
      <ToastStack items={toasts} close={close} />
    </C.Provider>
  );
}
function ToastStack({ items, close }) {
  return (
    <div className="toasts" aria-live="polite">
      {items.map((t) => (
        <div className={`toast ${t.type}`} key={t.id}>
          <span className="toast-dot" />
          <p>
            <strong>
              {t.type === 'success'
                ? 'Operación exitosa'
                : t.type === 'error'
                  ? 'Revisa la información'
                  : t.type === 'warning'
                    ? 'Aviso'
                    : 'Información'}
            </strong>
            {t.message}
          </p>
          <button onClick={() => close(t.id)}>×</button>
        </div>
      ))}
    </div>
  );
}
export const useApp = () => useContext(C);
