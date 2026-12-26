<div align="center">

# Brasa do Preguiças

### Concept restaurant website with two switchable versions: editorial newspaper and cinematic

[![Live site](https://img.shields.io/badge/Live-brasa--do--preguicas.vercel.app-0A1F44?style=for-the-badge)](https://brasa-do-preguicas.vercel.app)

<img src="docs/screenshot.webp" alt="Screenshot of the Brasa do Preguiças homepage" width="100%" />

</div>

---

Site fictício de restaurante de cozinha de brasa às margens do rio Preguiças,
em Barreirinhas/MA (Lençóis Maranhenses). Conceito criado para portfólio, com
**duas versões no mesmo site** — um modal na entrada deixa escolher, e dá para
trocar a qualquer momento pelo menu de cada versão:

- **Versão Jornal** (principal): linguagem editorial em papel claro, manchete
  tipográfica, trilho lateral numerado, carta da cozinha, cardápio como peça
  central em colunas com pontilhado, galeria horizontal e reserva como canhoto
  destacável.
- **Versão Cinematográfica**: hero em foto cheia ao pôr do sol com parallax,
  destaques da brasa, cardápio interativo por categorias, galeria com lightbox
  e reserva de mesa pelo WhatsApp.

Nas duas, a reserva envia os dados prontos pelo WhatsApp e há botão flutuante
de WhatsApp.

## Stack

- Vite + React
- Imagens em WebP (`public/images/`), hero em 1920px
- CSS puro, isolado por versão: `src/styles/v2.css` (Jornal) e
  `src/styles/v1.css` (Cinematográfica), mais `src/version-switch.css` (modal)
- Versão Jornal em `src/v2/`, versão Cinematográfica em `src/v1/` com
  componentes em `src/components/` e dados em `src/data/cardapio.js`
- `src/App.jsx` é a casca que alterna as versões

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

O build gera a pasta `dist/`, pronta para deploy em qualquer hospedagem
estática (a Vercel reconhece o Vite automaticamente).
