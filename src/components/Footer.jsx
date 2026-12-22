import { WHATSAPP_DISPLAY, waLink } from '../data/cardapio.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="logo">
            Brasa do <em>Preguiças</em>
          </p>
          <p>
            Cozinha de brasa às margens do rio Preguiças, em Barreirinhas/MA —
            a porta de entrada dos Lençóis Maranhenses.
          </p>
        </div>
        <div>
          <h3>Visite</h3>
          <p>
            Margem do rio Preguiças
            <br />
            Centro · Barreirinhas/MA
          </p>
          <p>Todos os dias, das 11h às 22h</p>
        </div>
        <div>
          <h3>Reserve</h3>
          <p>WhatsApp {WHATSAPP_DISPLAY}</p>
          <a
            className="btn btn-small"
            href={waLink('Olá! Quero reservar uma mesa no Brasa do Preguiças.')}
            target="_blank"
            rel="noreferrer"
          >
            Chamar no WhatsApp
          </a>
        </div>
      </div>
      <div className="container footer-base">
        <span>Brasa do Preguiças · Barreirinhas/MA</span>
        <span>Peixe do dia conforme a pesca da manhã</span>
      </div>
    </footer>
  );
}
