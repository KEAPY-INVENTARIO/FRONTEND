import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, information) {
    console.error('INVENTARIO-KEAPY UI error:', error, information);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="fatal-error">
          <section className="panel">
            <span className="eyebrow">Error de interfaz</span>
            <h1>No se pudo mostrar esta sección</h1>
            <p className="muted">
              Recarga la página. Si el problema continúa, limpia únicamente los datos locales
              antiguos del sitio y vuelve a intentarlo.
            </p>
            <button className="btn primary" onClick={() => window.location.reload()}>
              Recargar aplicación
            </button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
