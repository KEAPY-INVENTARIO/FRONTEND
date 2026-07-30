import { Header } from '../components/UI';
export default function About() {
  return (
    <>
      <Header eyebrow="Información" title="Ver más" text="Información general del proyecto." />
      <section className="panel">
        <h2>Creador</h2>
        <p className="muted">Los datos del creador se mostrarán cuando sean proporcionados.</p>
      </section>
    </>
  );
}
