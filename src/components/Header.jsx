import { useEffect, useState } from 'react';
import { waLink } from '../data/cardapio.js';

export default function Header({ onSwitchVersion }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['#sobre', 'A casa'],
    ['#destaques', 'Destaques'],
    ['#cardapio', 'Cardápio'],
    ['#galeria', 'Galeria'],
    ['#reserva', 'Reserva'],
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <a className="logo" href="#topo" aria-label="Brasa do Preguiças — início">
        <span className="logo-flame" aria-hidden="true">◆</span>
        <span>
          Brasa do <em>Preguiças</em>
        </span>
      </a>
      <nav className={`nav ${open ? 'open' : ''}`}>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <button type="button" className="version-link" onClick={() => { setOpen(false); onSwitchVersion?.(); }}>
          Versão jornal ⇄
        </button>
        <a
          className="btn btn-small"
          href={waLink('Olá! Quero reservar uma mesa no Brasa do Preguiças.')}
          target="_blank"
          rel="noreferrer"
        >
          Reservar mesa
        </a>
      </nav>
      <button
        className="menu-toggle"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
