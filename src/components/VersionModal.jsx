import { useEffect, useRef } from 'react';

/**
 * Modal inicial de escolha de versão, exibido a cada carregamento.
 * A versão principal é a Jornal (editorial); fechar (X, fundo ou Esc)
 * assume a Jornal. Dá para trocar depois pelo menu de cada versão.
 */
export default function VersionModal({ onChoose }) {
  const dialogRef = useRef(null);
  const jornalRef = useRef(null);
  const cineRef = useRef(null);

  useEffect(() => {
    jornalRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onChoose('jornal');
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      cineRef.current?.focus();
      return;
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      jornalRef.current?.focus();
      return;
    }
    if (event.key === 'Tab') {
      const focusables = dialogRef.current?.querySelectorAll('button');
      if (!focusables?.length) return;
      const list = [...focusables];
      const index = list.indexOf(document.activeElement);
      event.preventDefault();
      const next = event.shiftKey
        ? list[(index - 1 + list.length) % list.length]
        : list[(index + 1) % list.length];
      next.focus();
    }
  };

  return (
    <div
      className="version-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onChoose('jornal');
      }}
    >
      <div
        className="version-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="version-title"
        aria-describedby="version-desc"
        ref={dialogRef}
        onKeyDown={onKeyDown}
      >
        <button
          type="button"
          className="version-close"
          aria-label="Fechar e ver a versão Jornal"
          onClick={() => onChoose('jornal')}
        >
          ✕
        </button>
        <span className="version-kicker">Brasa do Preguiças · Barreirinhas/MA</span>
        <h2 id="version-title">Como você quer ver o site?</h2>
        <p id="version-desc">
          O mesmo restaurante, duas experiências. Dá para trocar quando quiser pelo menu.
        </p>
        <div className="version-options">
          <button
            type="button"
            className="version-card version-card-main"
            ref={jornalRef}
            onClick={() => onChoose('jornal')}
          >
            <span className="version-badge">Principal</span>
            <strong>Versão Jornal</strong>
            <span>
              Editorial, em papel claro: manchete, carta da cozinha e o cardápio
              inteiro, sem rodeio.
            </span>
          </button>
          <button
            type="button"
            className="version-card"
            ref={cineRef}
            onClick={() => onChoose('cinematografica')}
          >
            <strong>Versão Cinematográfica</strong>
            <span>
              Foto cheia ao pôr do sol, destaques da brasa e galeria com
              ampliação.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
