import { useState } from 'react';
import { cardapio, waLink } from '../data/cardapio.js';

export default function Cardapio() {
  const categorias = Object.keys(cardapio);
  const [ativa, setAtiva] = useState(categorias[1]);

  return (
    <section className="section cardapio" id="cardapio">
      <div className="container">
        <p className="eyebrow reveal">Cardápio</p>
        <h2 className="reveal">
          Da brasa, do rio
          <br />e do mar
        </h2>
        <div className="tabs reveal" role="tablist" aria-label="Categorias do cardápio">
          {categorias.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={ativa === cat}
              className={ativa === cat ? 'active' : ''}
              onClick={() => setAtiva(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <ul className="menu-list" key={ativa}>
          {cardapio[ativa].map(([nome, descricao, preco]) => (
            <li key={nome}>
              <div>
                <h3>{nome}</h3>
                <p>{descricao}</p>
              </div>
              <span className="dots" aria-hidden="true" />
              <strong>{preco}</strong>
            </li>
          ))}
        </ul>
        <p className="menu-note reveal">
          Preços por prato. Peixe do dia conforme a pesca da manhã — pergunte à
          equipe o que chegou do rio.
        </p>
        <a
          className="btn reveal"
          href={waLink('Olá! Vi o cardápio do Brasa do Preguiças e quero fazer uma reserva.')}
          target="_blank"
          rel="noreferrer"
        >
          Reservar e garantir sua mesa
        </a>
      </div>
    </section>
  );
}
