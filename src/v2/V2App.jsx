import { useState } from 'react'

const WA = '5598970012213'
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`

const menu = [
  ['01', 'Para começar', [
    ['Casquinha de caranguejo', 'gratinada, farofa crocante', '38'],
    ['Bolinho de peixe da casa', 'maionese de limão e pimenta-de-cheiro', '32'],
    ['Camarão alho e óleo', 'alho dourado, azeite, salsinha', '56'],
    ['Salada do rio', 'castanha e vinagrete de maracujá', '29'],
    ['Caldo de sururu', 'leite de coco e cheiro-verde', '34'],
  ]],
  ['02', 'Da brasa', [
    ['Peixe inteiro na brasa', 'para dois · arroz de cuxá, farofa de buriti', '119'],
    ['Filé de peixe grelhado', 'purê de macaxeira, manteiga de ervas', '68'],
    ['Camarão na brasa', 'espetinhos marinados, farofa da casa', '74'],
    ['Picanha na tábua', 'para dois · baião de dois, macaxeira frita', '149'],
    ['Frango caipira na grelha', 'ervas, arroz de cuxá, salada do rio', '58'],
  ]],
  ['03', 'Do mar e do rio', [
    ['Moqueca do Preguiças', 'para dois · peixe, camarão, pirão', '98'],
    ['Peixada maranhense', 'legumes, ovo cozido, pirão de peixe', '82'],
    ['Arroz de mariscos', 'camarão, sururu e lula, caldoso', '79'],
    ['Caranguejo no coco', 'inteiro, leite de coco e pimentões', '64'],
    ['Risoto de camarão', 'cremoso, camarões grelhados, parmesão', '84'],
  ]],
  ['04', 'Para terminar', [
    ['Mousse de maracujá', 'calda da fruta, farofa de castanha', '22'],
    ['Doce de buriti com queijo', 'queijo coalho grelhado', '24'],
    ['Sorvete de açaí com farinha', 'farinha de tapioca, leite condensado', '26'],
    ['Caipirinha do pôr do sol', 'cachaça artesanal, limão, maracujá', '28'],
    ['Suco de cajuína com hortelã', 'feito na hora', '16'],
  ]],
]

const fotos = [
  ['/images/peixe-inteiro-brasa.webp', 'Fig. 1 — o peixe do dia, aberto na grelha'],
  ['/images/camarao-brasa.webp', 'Fig. 2 — camarão marinado no alho'],
  ['/images/moqueca.webp', 'Fig. 3 — moqueca na panela de barro'],
  ['/images/chef-brasa.webp', 'Fig. 4 — fogo aberto, sem pressa'],
  ['/images/carne-brasa.webp', 'Fig. 5 — cortes na tábua'],
  ['/images/sobremesa-maracuja.webp', 'Fig. 6 — maracujá para fechar'],
]

export default function V2App({ onSwitchVersion }) {
  const [form, setForm] = useState({ nome: '', pessoas: '2', dia: '', hora: '18:30' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const reserva = wa(`Olá, Brasa do Preguiças! Sou ${form.nome || '—'} e quero reservar mesa para ${form.pessoas} pessoa(s)${form.dia ? ` no dia ${form.dia}` : ''} às ${form.hora}.`)

  return (
    <div className="bp-v2"><div className="paper">
      <aside className="rail">
        <a className="rail-mark" href="#topo">B—P</a>
        <nav>
          <a href="#carta"><span>01</span>A carta</a>
          <a href="#cardapio"><span>02</span>Cardápio</a>
          <a href="#figuras"><span>03</span>Figuras</a>
          <a href="#reserva"><span>04</span>Reserva</a>
          <button type="button" className="rail-switch" onClick={onSwitchVersion}><span>⇄</span>Versão cinematográfica</button>
        </nav>
        <p className="rail-foot">Rio Preguiças<br />Barreirinhas — MA</p>
      </aside>

      <main id="topo">
        <header className="masthead">
          <div className="dateline">
            <span>Barreirinhas, Maranhão</span>
            <span>Edição do pôr do sol</span>
            <span>Todos os dias · 11h às 23h</span>
          </div>
          <h1>Brasa<br /><em>do Preguiças</em></h1>
          <div className="deck">
            <p className="quote">“O rio passa devagar. A brasa, não.”</p>
            <p>Cozinha de fogo aberto às margens do Preguiças: o peixe que chegou de manhã, o camarão do mangue e a mesa posta para ver o dia cair sobre a água.</p>
            <div className="deck-actions">
              <a className="btn-solid" href="#reserva">Reservar mesa →</a>
              <a className="btn-line" href="#cardapio">Ler o cardápio</a>
            </div>
          </div>
          <figure className="cover">
            <img src="/images/caipirinha-por-do-sol.webp" alt="Caipirinha ao pôr do sol no deck sobre o rio Preguiças" />
            <figcaption>Capa — o deck às 17h47, quando o rio vira espelho. Foto da casa.</figcaption>
          </figure>
        </header>

        <section id="carta" className="letter">
          <p className="folio">01 — A carta</p>
          <div className="letter-grid">
            <h2>Uma carta<br />de quem cozinha<br /><em>no rio.</em></h2>
            <div className="letter-body">
              <p><span className="drop">A</span>qui não há pressa nem cardápio plastificado. Há uma grelha acesa desde cedo, o peixe do dia aberto no sal grosso e a farofa de buriti que a gente faz na casa.</p>
              <p>Quem vem de passeio pelos Lençóis chega com fome de verdade; quem é da cidade vem pelo pôr do sol. Os dois sentam na mesma mesa — e é assim que a casa gosta.</p>
              <p className="sign">— a cozinha do Brasa</p>
            </div>
            <figure className="letter-photo">
              <img src="/images/peixe-inteiro-brasa.webp" alt="Peixe inteiro grelhado na brasa em tábua de madeira" />
              <figcaption>O prato que deu nome à casa.</figcaption>
            </figure>
          </div>
          <ul className="notes">
            <li><b>11h–23h</b> todos os dias</li>
            <li><b>Deck</b> sobre o rio, mesas ao ar livre</li>
            <li><b>Grupos</b> a partir de 10, menu fechado</li>
            <li><b>Pix e cartão</b> débito e crédito</li>
          </ul>
        </section>

        <section id="cardapio" className="menu">
          <div className="menu-head">
            <p className="folio">02 — Cardápio</p>
            <h2>O cardápio,<br /><em>inteiro, sem rodeio.</em></h2>
            <p className="menu-note">Preços em reais. O peixe é o do dia — pergunte ao chegar qual veio do rio.</p>
          </div>
          <div className="menu-cols">
            {menu.map(([num, titulo, pratos]) => (
              <div className="menu-block" key={num}>
                <h3><span>{num}</span>{titulo}</h3>
                {pratos.map(([nome, desc, preco]) => (
                  <div className="dish" key={nome}>
                    <div className="dish-line"><span className="dish-name">{nome}</span><span className="dots" /><span className="dish-price">{preco}</span></div>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="figuras" className="figures">
          <p className="folio">03 — Figuras</p>
          <h2>Arraste para o lado <em>→</em></h2>
          <div className="strip">
            {fotos.map(([src, cap], i) => (
              <figure key={src} className={i % 2 ? 'fig down' : 'fig'}>
                <img src={src} alt={cap} loading="lazy" />
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="reserva" className="reserve">
          <p className="folio">04 — Reserva</p>
          <div className="ticket">
            <div className="ticket-main">
              <h2>Recorte e<br /><em>reserve.</em></h2>
              <p>No almoço de fim de semana e no pôr do sol, a mesa do deck acaba cedo. Preencha o canhoto e envie pelo WhatsApp — a casa confirma na hora.</p>
              <p className="ticket-contact">(98) 97001-2213 · margens do rio Preguiças, Barreirinhas/MA</p>
            </div>
            <form className="stub" onSubmit={(e) => { e.preventDefault(); window.open(reserva, '_blank') }}>
              <label>Nome<input value={form.nome} onChange={set('nome')} placeholder="Seu nome" /></label>
              <label>Pessoas<select value={form.pessoas} onChange={set('pessoas')}>{[1,2,3,4,5,6,8,10].map(n => <option key={n}>{n}</option>)}</select></label>
              <label>Dia<input type="date" value={form.dia} onChange={set('dia')} /></label>
              <label>Hora<select value={form.hora} onChange={set('hora')}>{['11:30','12:30','17:30','18:30','19:30','20:30'].map(h => <option key={h}>{h}</option>)}</select></label>
              <button type="submit">Enviar pelo WhatsApp →</button>
            </form>
          </div>
        </section>

        <footer>
          <p className="foot-mark">Brasa <em>do Preguiças</em></p>
          <p>Barreirinhas/MA · todos os dias, 11h às 23h · (98) 97001-2213</p>
          <p className="fine">Restaurante fictício, criado como conceito. Fim da edição.</p>
        </footer>
      </main>

      <a className="wa-ball" href={wa('Olá, Brasa do Preguiças! Quero reservar uma mesa.')} target="_blank" rel="noreferrer" aria-label="Reservar pelo WhatsApp">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.9-1.4-1.3-3-1.3-4.7C7.7 10.4 11.4 6.7 16 6.7s8.3 3.7 8.3 8.2-3.7 9.9-8.3 9.9zm4.6-7.4c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1-2.3-1.1-3.8-2-5.3-4.5-.4-.7.4-.6 1-2.1.1-.2 0-.4 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4.1 1.1 2.4 2.4 3.9 4.6 5.3 1.7 1.1 2.4 1.2 3.2 1.3.5.1 1.5-.2 1.7-.7.2-.5.2-.9.2-1 0-.1-.2-.2-.4-.3z"/></svg>
      </a>
    </div></div>
  )
}
