import { useEffect } from 'react';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import Cardapio from '../components/Cardapio.jsx';
import Galeria from '../components/Galeria.jsx';
import Reserva from '../components/Reserva.jsx';
import Footer from '../components/Footer.jsx';
import { destaques, faq, waLink } from '../data/cardapio.js';

const WA_ICON = (
  <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true">
    <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a9.7 9.7 0 0 1-1.9-5.9C7.1 9.6 11.1 5.7 16 5.7s8.9 3.9 8.9 8.7-4 10.4-8.9 10.4zm4.9-7.3c-.3-.1-1.6-.8-1.8-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-3.6-3.2c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.6l-.8-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a12.6 12.6 0 0 0 4.9 4.4c1.8.9 2.6 1 3.5.8.6-.1 1.6-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4z" />
  </svg>
);

export default function V1App({ onSwitchVersion }) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="bp-v1">
      <Header onSwitchVersion={onSwitchVersion} />
      <main>
        <Hero />

        <div className="marquee" aria-hidden="true">
          <span>
            Peixe inteiro na brasa · Camarão no espeto · Moqueca maranhense ·
            Deck no rio Preguiças · Caipirinha do pôr do sol ·&nbsp;
          </span>
          <span>
            Peixe inteiro na brasa · Camarão no espeto · Moqueca maranhense ·
            Deck no rio Preguiças · Caipirinha do pôr do sol ·&nbsp;
          </span>
        </div>

        <section className="section sobre" id="sobre">
          <div className="container sobre-grid">
            <div className="sobre-media reveal">
              <img
                src="/images/peixe-inteiro-brasa.webp"
                alt="Peixe inteiro na brasa servido em tábua de madeira com farofa e limão"
                loading="lazy"
              />
              <span className="sobre-badge">Peixe do dia, direto do rio</span>
            </div>
            <div className="reveal">
              <p className="eyebrow">A casa</p>
              <h2>
                Um restaurante de fogo aberto,
                <br />
                <em>sem pressa</em> — como o rio.
              </h2>
              <p>
                O Brasa do Preguiças nasceu da vontade de cozinhar do jeito
                mais simples e mais difícil: só fogo, sal e o que a pesca da
                manhã trouxer. Peixes inteiros abertos na grelha, camarão no
                espeto e a moqueca que atravessa gerações no Maranhão.
              </p>
              <p>
                De dia, o almoço é à sombra da varanda. No fim da tarde, o
                deck vira camarote: caipirinha na mão, brasa acesa e o sol
                caindo sobre o rio Preguiças, a poucos minutos das lagoas dos
                Lençóis.
              </p>
              <ul className="sobre-list">
                <li>Fogo de lenha aceso todos os dias às 10h</li>
                <li>Peixe fresco da pesca artesanal local</li>
                <li>Arroz de cuxá, farofa de buriti e sabores do Maranhão</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section destaques" id="destaques">
          <div className="container">
            <p className="eyebrow reveal">Destaques</p>
            <h2 className="reveal">Os pratos que fazem a fama da brasa</h2>
            <div className="cards">
              {destaques.map((d) => (
                <article className="card reveal" key={d.nome}>
                  <div className="card-media">
                    <img src={d.img} alt={d.alt} loading="lazy" />
                    <span className="card-preco">{d.preco}</span>
                  </div>
                  <div className="card-body">
                    <h3>{d.nome}</h3>
                    <p>{d.descricao}</p>
                    <a
                      href={waLink(`Olá! Quero reservar uma mesa e provar o prato: ${d.nome}.`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Reservar e provar →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Cardapio />

        <section className="experiencia">
          <img
            src="/images/chef-brasa.webp"
            alt="Cozinha de fogo aberto do restaurante"
            loading="lazy"
          />
          <div className="experiencia-shade" />
          <div className="container experiencia-content reveal">
            <p className="eyebrow">Experiência</p>
            <h2>Chegue para o almoço.
              <br />Fique para o pôr do sol.</h2>
            <p>
              Depois do passeio pelas lagoas, o caminho de volta passa pela
              nossa brasa. Almoço reforçado, banho de rio na margem e o
              entardecer mais bonito de Barreirinhas, com a cozinha a poucos
              metros da sua mesa.
            </p>
            <a
              className="btn"
              href={waLink('Olá! Quero reservar uma mesa no deck para o pôr do sol.')}
              target="_blank"
              rel="noreferrer"
            >
              Garantir mesa no deck
            </a>
          </div>
        </section>

        <Galeria />
        <Reserva />

        <section className="section faq">
          <div className="container">
            <p className="eyebrow reveal">Perguntas frequentes</p>
            <h2 className="reveal">Antes de vir</h2>
            <div className="faq-list">
              {faq.map(([pergunta, resposta]) => (
                <details className="reveal" key={pergunta}>
                  <summary>{pergunta}</summary>
                  <p>{resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a
        className="wa-float"
        href={waLink('Olá! Quero reservar uma mesa no Brasa do Preguiças.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Reservar pelo WhatsApp"
      >
        {WA_ICON}
      </a>
    </div>
  );
}
