export const WHATSAPP = '5598970012213';
export const WHATSAPP_DISPLAY = '(98) 97001-2213';

export const waLink = (texto) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export const destaques = [
  {
    nome: 'Peixe inteiro na brasa',
    descricao:
      'O peixe do dia aberto na grelha, sal grosso, limão e farofa de buriti. Serve duas pessoas, direto na tábua.',
    preco: 'R$ 119',
    img: '/images/peixe-inteiro-brasa.webp',
    alt: 'Peixe inteiro grelhado na brasa servido em tábua de madeira',
  },
  {
    nome: 'Camarão na brasa',
    descricao:
      'Espetinhos de camarão marinados no alho e na pimenta-de-cheiro, finalizados com manteiga de ervas.',
    preco: 'R$ 74',
    img: '/images/camarao-brasa.webp',
    alt: 'Espetinhos de camarão grelhados',
  },
  {
    nome: 'Moqueca do Preguiças',
    descricao:
      'Peixe e camarão no leite de coco, azeite de dendê na medida e coentro fresco. Acompanha arroz branco e pirão.',
    preco: 'R$ 98',
    img: '/images/moqueca.webp',
    alt: 'Moqueca de peixe e camarão em panela de barro',
  },
];

export const cardapio = {
  Entradas: [
    ['Casquinha de caranguejo', 'Caranguejo desfiado gratinado com farofa crocante', 'R$ 38'],
    ['Bolinho de peixe da casa', 'Seis unidades, maionese de limão e pimenta-de-cheiro', 'R$ 32'],
    ['Camarão alho e óleo', 'Camarões salteados no azeite, alho dourado e salsinha', 'R$ 56'],
    ['Salada do rio', 'Folhas, tomate, cebola roxa, castanha e vinagrete de maracujá', 'R$ 29'],
    ['Caldo de sururu', 'Caldo encorpado de sururu com leite de coco e cheiro-verde', 'R$ 34'],
  ],
  'Da brasa': [
    ['Peixe inteiro na brasa (2 pessoas)', 'Peixe do dia, arroz de cuxá, farofa de buriti e vinagrete', 'R$ 119'],
    ['Filé de peixe grelhado', 'Legumes na grelha, purê de macaxeira e manteiga de ervas', 'R$ 68'],
    ['Camarão na brasa', 'Espetinhos marinados, arroz branco e farofa da casa', 'R$ 74'],
    ['Picanha na tábua (2 pessoas)', 'Cortes na brasa, macaxeira frita, baião de dois e vinagrete', 'R$ 149'],
    ['Frango caipira na grelha', 'Marinado em ervas, arroz de cuxá e salada do rio', 'R$ 58'],
  ],
  'Do mar e do rio': [
    ['Moqueca do Preguiças (2 pessoas)', 'Peixe e camarão, arroz branco, pirão e farofa', 'R$ 98'],
    ['Peixada maranhense', 'Peixe cozido com legumes, ovo cozido e pirão de peixe', 'R$ 82'],
    ['Arroz de mariscos', 'Camarão, sururu e lula no arroz caldoso com coentro', 'R$ 79'],
    ['Caranguejo no coco', 'Caranguejo inteiro cozido no leite de coco e pimentões', 'R$ 64'],
    ['Risoto de camarão', 'Arroz cremoso, camarões grelhados e parmesão', 'R$ 84'],
  ],
  'Sobremesas e drinks': [
    ['Mousse de maracujá', 'Com calda da fruta e farofa de castanha', 'R$ 22'],
    ['Doce de buriti com queijo', 'Doce artesanal da região com queijo coalho grelhado', 'R$ 24'],
    ['Sorvete de açaí com farinha', 'Açaí cremoso, farinha de tapioca e leite condensado', 'R$ 26'],
    ['Caipirinha do pôr do sol', 'Cachaça artesanal, limão e toque de maracujá', 'R$ 28'],
    ['Suco de cajuína com hortelã', 'Refrescante, feito na hora', 'R$ 16'],
  ],
};

export const galeria = [
  ['/images/peixe-inteiro-brasa.webp', 'Peixe inteiro na brasa'],
  ['/images/caipirinha-por-do-sol.webp', 'Caipirinha ao pôr do sol no deck'],
  ['/images/camarao-brasa.webp', 'Camarão na brasa'],
  ['/images/moqueca.webp', 'Moqueca do Preguiças'],
  ['/images/chef-brasa.webp', 'Nossa cozinha de fogo aberto'],
  ['/images/peixe-grelhado.webp', 'Filé de peixe grelhado'],
  ['/images/carne-brasa.webp', 'Carnes na tábua'],
  ['/images/sobremesa-maracuja.webp', 'Mousse de maracujá'],
];

export const faq = [
  [
    'Precisa reservar?',
    'No almoço de fim de semana e no pôr do sol, recomendamos reservar pelo WhatsApp. Nos demais horários, é só chegar.',
  ],
  [
    'Vocês atendem grupos e excursões?',
    'Sim. Para grupos a partir de 10 pessoas, montamos menu fechado com entrada, prato principal e sobremesa. Chame no WhatsApp para cotação.',
  ],
  [
    'Tem opção vegetariana?',
    'Temos saladas, legumes na brasa, baião de dois sem carne e pratos com macaxeira e queijo coalho. Avise a equipe ao reservar.',
  ],
  [
    'Aceita cartão e Pix?',
    'Aceitamos Pix, débito e crédito. Para grupos grandes, pedimos 30% de sinal na reserva.',
  ],
];
