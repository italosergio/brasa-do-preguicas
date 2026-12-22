import { useEffect, useRef } from 'react';
import { waLink } from '../data/cardapio.js';

export default function Hero() {
  const imgRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (imgRef.current) {
        imgRef.current.style.transform = `translateY(${window.scrollY * 0.28}px) scale(1.08)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="hero" id="topo">
      <div className="hero-media">
        <img
          ref={imgRef}
          src="/images/caipirinha-por-do-sol.webp"
          alt="Caipirinha no deck do restaurante ao pôr do sol, às margens do rio Preguiças"
        />
        <div className="hero-shade" />
      </div>
      <div className="hero-content">
        <p className="eyebrow hero-in">Barreirinhas · Lençóis Maranhenses</p>
        <h1 className="hero-in">
          Fogo, rio e<br />
          <em>pôr do sol</em>
          <br />
          na mesma mesa.
        </h1>
        <p className="hero-sub hero-in">
          Cozinha de brasa às margens do rio Preguiças: peixe inteiro na grelha,
          camarão no espeto e moqueca maranhense, servidos no deck enquanto o
          sol se despede sobre as águas.
        </p>
        <div className="hero-actions hero-in">
          <a
            className="btn"
            href={waLink('Olá! Quero reservar uma mesa no Brasa do Preguiças para o pôr do sol.')}
            target="_blank"
            rel="noreferrer"
          >
            Reservar pelo WhatsApp
          </a>
          <a className="btn btn-ghost" href="#cardapio">
            Ver cardápio
          </a>
        </div>
        <ul className="hero-facts hero-in">
          <li>
            <strong>11h–22h</strong>
            <span>todos os dias</span>
          </li>
          <li>
            <strong>Deck no rio</strong>
            <span>mesas ao pôr do sol</span>
          </li>
          <li>
            <strong>Grupos</strong>
            <span>menu fechado p/ excursões</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
