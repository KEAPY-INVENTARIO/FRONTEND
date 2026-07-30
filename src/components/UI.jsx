import { X, Inbox } from 'lucide-react';
export function Button({ children, icon: Icon, variant = 'primary', ...p }) {
  return (
    <button className={`btn ${variant}`} {...p}>
      {Icon && <Icon size={17} />} {children}
    </button>
  );
}
export function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={onClose}>
      <section className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <header>
          <div>
            <span className="eyebrow">Formulario</span>
            <h2>{title}</h2>
          </div>
          <button className="icon" onClick={onClose}>
            <X />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
export function Empty({ title, text }) {
  return (
    <div className="empty">
      <Inbox />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
export function Header({ eyebrow, title, text, children }) {
  return (
    <header className="page-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {children}
    </header>
  );
}
