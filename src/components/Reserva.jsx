import { useState } from 'react';
import { waLink } from '../data/cardapio.js';

export default function Reserva() {
  const [form, setForm] = useState({
    nome: '',
    data: '',
    hora: '17:30',
    pessoas: '2',
    ambiente: 'Deck no rio (pôr do sol)',
  });

  const set = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    const dataFmt = form.data
      ? new Date(`${form.data}T12:00:00`).toLocaleDateString('pt-BR')
      : 'a combinar';
    const texto = [
      'Olá! Quero reservar uma mesa no Brasa do Preguiças.',
      `Nome: ${form.nome || '—'}`,
      `Data: ${dataFmt} às ${form.hora}`,
      `Pessoas: ${form.pessoas}`,
      `Ambiente: ${form.ambiente}`,
    ].join('\n');
    window.open(waLink(texto), '_blank', 'noreferrer');
  };

  return (
    <section className="section reserva" id="reserva">
      <div className="container reserva-grid">
        <div className="reveal">
          <p className="eyebrow">Reserva</p>
          <h2>
            Sua mesa de frente
            <br />
            para o pôr do sol
          </h2>
          <p>
            Preencha e envie: a reserva chega pronta no nosso WhatsApp e
            confirmamos em minutos. Para grupos e excursões, fale com a gente
            para montar um menu fechado.
          </p>
          <ul className="info-list">
            <li>
              <strong>Horários</strong>
              <span>Todos os dias, das 11h às 22h · cozinha até 21h30</span>
            </li>
            <li>
              <strong>Onde</strong>
              <span>Margem do rio Preguiças, centro de Barreirinhas/MA</span>
            </li>
            <li>
              <strong>WhatsApp</strong>
              <span>(98) 97001-2213</span>
            </li>
          </ul>
        </div>
        <form className="reserva-form reveal" onSubmit={enviar}>
          <label>
            Seu nome
            <input
              type="text"
              placeholder="Como podemos te chamar?"
              value={form.nome}
              onChange={set('nome')}
              required
            />
          </label>
          <div className="form-row">
            <label>
              Data
              <input type="date" value={form.data} onChange={set('data')} required />
            </label>
            <label>
              Horário
              <select value={form.hora} onChange={set('hora')}>
                {['11:30', '12:30', '13:30', '17:00', '17:30', '18:00', '19:00', '20:00'].map(
                  (h) => (
                    <option key={h}>{h}</option>
                  ),
                )}
              </select>
            </label>
            <label>
              Pessoas
              <select value={form.pessoas} onChange={set('pessoas')}>
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Ambiente
            <select value={form.ambiente} onChange={set('ambiente')}>
              <option>Deck no rio (pôr do sol)</option>
              <option>Salão interno</option>
              <option>Varanda sombreada</option>
            </select>
          </label>
          <button className="btn btn-block" type="submit">
            Enviar reserva pelo WhatsApp
          </button>
          <p className="form-note">Sem compromisso: só confirmamos depois da sua resposta.</p>
        </form>
      </div>
    </section>
  );
}
