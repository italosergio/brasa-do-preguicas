import { useEffect, useState } from 'react';
import V1App from './v1/V1App.jsx';
import V2App from './v2/V2App.jsx';
import VersionModal from './components/VersionModal.jsx';
import './styles/v1.css';
import './styles/v2.css';
import './version-switch.css';

export default function App() {
  // Duas versões do mesmo site, como no O Jacaré Pub.
  // A principal é a Jornal (editorial); a Cinematográfica é a alternativa.
  // O modal de escolha abre a cada carregamento; fechar assume a Jornal.
  const [version, setVersion] = useState('jornal');
  const [choosing, setChoosing] = useState(true);

  const chooseVersion = (next) => {
    setVersion(next);
    setChoosing(false);
  };

  // Ao trocar de versão, volta ao topo (as alturas das páginas são bem diferentes)
  // e o fundo da página acompanha a versão, sem faixa branca no overscroll.
  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.background =
      version === 'cinematografica' ? '#1c1410' : '#f4eee1';
  }, [version]);

  return (
    <>
      {version === 'cinematografica' ? (
        <V1App onSwitchVersion={() => setVersion('jornal')} />
      ) : (
        <V2App onSwitchVersion={() => setVersion('cinematografica')} />
      )}
      {choosing && <VersionModal onChoose={chooseVersion} />}
    </>
  );
}
