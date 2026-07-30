import { Navigate, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import { Login, Register } from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Files from './pages/Files';
import Commercial from './pages/Commercial';
import Profile from './pages/Profile';
import About from './pages/About';
function Guard({ children }) {
  const { user } = useApp();
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" replace />;
}
const g = (x) => <Guard>{x}</Guard>;
function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      <Route path="/dashboard" element={g(<Dashboard />)} />
      <Route path="/inventario" element={g(<Products />)} />
      <Route path="/archivos" element={g(<Files />)} />
      <Route path="/comprobantes" element={g(<Commercial />)} />
      <Route path="/perfil" element={g(<Profile />)} />
      <Route path="/acerca" element={g(<About />)} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <Router />
      </AppProvider>
    </ErrorBoundary>
  );
}
