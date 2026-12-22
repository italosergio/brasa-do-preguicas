import { useState } from 'react';
import { galeria } from '../data/cardapio.js';

export default function Galeria() {
  const [aberta, setAberta] = useState(null);

  return (
    <section className="section galeria" id="galeria">
      <div className="container">
        <p className="eyebrow reveal">Galeria</p>
        <h2 className="reveal">Um pouco da casa</h2>
        <div className="galeria-grid">
          {galeria.map(([src, alt], i) => (
            <button
              key={src}
              className={`galeria-item reveal ${i % 5 === 0 ? 'wide' : ''}`}
              onClick={() => setAberta({ src, alt })}
              aria-label={`Ampliar foto: ${alt}`}
            >
              <img src={src} alt={alt} loading="lazy" />
              <span>{alt}</span>
            </button>
          ))}
        </div>
      </div>
      {aberta && (
        <div
          className="lightbox"
          role="dialog"
          aria-label={aberta.alt}
          onClick={() => setAberta(null)}
        >
          <img src={aberta.src} alt={aberta.alt} />
          <p>{aberta.alt}</p>
          <button aria-label="Fechar foto ampliada">×</button>
        </div>
      )}
    </section>
  );
}
