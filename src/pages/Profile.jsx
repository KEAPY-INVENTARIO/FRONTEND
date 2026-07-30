import { useState } from 'react';
import { Camera, Save } from 'lucide-react';
import useStore from '../hooks/useStore';
import { K } from '../utils/storage';
import { useApp } from '../context/AppContext';
import { Button, Header } from '../components/UI';
export default function Profile() {
  const [p, setP] = useStore(K.profile, { name: '', email: '', avatar: '' });
  const { notify } = useApp();
  const photo = (e) => {
    const f = e.target.files[0];
    if (!f) return notify('error', 'No se seleccionó una imagen.');
    if (!f.type.startsWith('image/'))
      return notify('error', 'El archivo seleccionado no es una imagen.');
    const r = new FileReader();
    r.onload = () => {
      setP({ ...p, avatar: r.result });
      notify('success', 'Fotografía actualizada correctamente.');
    };
    r.readAsDataURL(f);
  };
  return (
    <>
      <Header
        eyebrow="Cuenta personal"
        title="Perfil"
        text="Actualiza tu información personal."
      />
      <section className="profile">
        <aside>
          <div className="avatar">
            {p.avatar ? <img src={p.avatar} alt="Perfil" /> : <span>PERFIL</span>}
          </div>
          <label className="btn soft">
            <Camera />
            Cambiar foto
            <input hidden type="file" accept="image/*" onChange={photo} />
          </label>
        </aside>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (p.email && !p.email.includes('@'))
              return notify('error', 'El correo del perfil no es válido.');
            notify('success', 'Perfil guardado correctamente.');
          }}
        >
          <label className="field">
            <span>Nombre</span>
            <input value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} />
          </label>
          <label className="field">
            <span>Correo</span>
            <input value={p.email} onChange={(e) => setP({ ...p, email: e.target.value })} />
          </label>
          <Button icon={Save}>Guardar cambios</Button>
        </form>
      </section>
    </>
  );
}
