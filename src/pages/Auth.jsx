import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, LockKeyhole, UserRound, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { K, read, write } from '../utils/storage';
export function Login() {
  const [email, setEmail] = useState(''),
    [password, setPassword] = useState('');
  const { login, notify } = useApp();
  const n = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return notify('error', 'Ingresa un correo electrónico válido.');
    if (password.length < 6)
      return notify('error', 'La contraseña debe tener al menos 6 caracteres.');
    login(email);
    n('/dashboard');
  };
  return (
    <AuthFrame>
      <form className="auth-card" onSubmit={submit}>
        <img
          src="/assets/images/logo.png"
          alt="Logo"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
        <span className="eyebrow">Bienvenido</span>
        <h2>Iniciar sesión</h2>
        <p>Ingresa tus datos para continuar.</p>
        <Field icon={Mail} label="Correo" type="email" value={email} set={setEmail} />
        <Field
          icon={LockKeyhole}
          label="Contraseña"
          type="password"
          value={password}
          set={setPassword}
        />
        <button className="btn primary full">
          Ingresar <ArrowRight size={18} />
        </button>
        <footer>
          ¿No tienes cuenta? <Link to="/registro">Crear cuenta</Link>
        </footer>
      </form>
    </AuthFrame>
  );
}
export function Register() {
  const [name, setName] = useState(''),
    [email, setEmail] = useState(''),
    [password, setPassword] = useState('');
  const { notify } = useApp();
  const n = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2)
      return notify('error', 'El nombre debe tener al menos 2 caracteres.');
    if (!email.includes('@')) return notify('error', 'El correo ingresado no es válido.');
    if (password.length < 6)
      return notify('error', 'La contraseña debe tener al menos 6 caracteres.');
    const users = read(K.users, []);
    if (users.some((u) => u.email === email))
      return notify('error', 'Ya existe una cuenta con ese correo.');
    write(K.users, [...users, { name, email }]);
    notify('success', 'Cuenta creada exitosamente. Ya puedes iniciar sesión.');
    n('/login');
  };
  return (
    <AuthFrame>
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">Nueva cuenta</span>
        <h2>Crear sesión</h2>
        <Field icon={UserRound} label="Nombre" value={name} set={setName} />
        <Field icon={Mail} label="Correo" type="email" value={email} set={setEmail} />
        <Field
          icon={LockKeyhole}
          label="Contraseña"
          type="password"
          value={password}
          set={setPassword}
        />
        <button className="btn primary full">Crear cuenta</button>
        <footer>
          <Link to="/login">Volver al inicio</Link>
        </footer>
      </form>
    </AuthFrame>
  );
}
function Field({ icon: Icon, label, type = 'text', value, set }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="input-icon">
        <Icon size={18} />
        <input type={type} value={value} onChange={(e) => set(e.target.value)} required />
      </div>
    </label>
  );
}
function AuthFrame({ children }) {
  return (
    <main className="auth">
      <section className="auth-visual">
        <span className="badge">Control y orden</span>
        <h1>
          Todo tu negocio,
          <br />
          <em>en un solo lugar.</em>
        </h1>
        <p>Productos, archivos, cotizaciones y facturas con una experiencia clara.</p>
      </section>
      <section className="auth-panel">{children}</section>
    </main>
  );
}
