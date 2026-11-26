# Authentication Forms — React + Tailwind CSS

SPA didática com telas **Sign In** e **Sign Up**, construída por composição de componentes reutilizáveis. A interface é uma demonstração: não há backend nem autenticação real.

## Requisitos

- Node.js compatível com o Vite instalado
- npm
- Navegador moderno

## Instalação e execução

```bash
npm install
npm run dev
```

## Compilação

```bash
npm run build
npm run preview
```

## Tecnologias

- React 19 + Vite 7
- Tailwind CSS 4 (plugin `@tailwindcss/vite`)
- JavaScript (JSX)
- Fonte Inter

## Arquitetura

```
App
└── AuthPage
    ├── BackgroundEffects
    ├── AuthBadge
    ├── SignInForm
    │   ├── Input
    │   ├── Button
    │   ├── AuthDivider
    │   └── SocialLogin → SocialButton
    └── SignUpForm
        ├── Input
        ├── Button
        ├── AuthDivider
        └── SocialLogin → SocialButton
```

- `src/pages/AuthPage.jsx`: estado que alterna entre formulários sem reload.
- `src/components/ui/Input.jsx`: campo reutilizável, controlado, com erro acessível.
- `src/components/ui/Button.jsx`: CTA reutilizável com estado de loading.
- `src/components/ui/SocialButton.jsx`: botões sociais com `aria-label`.
- `src/components/ui/AuthBadge.jsx`: etiqueta `AUTHENTICATION UI`.
- `src/components/auth/`: formulários, divisor e grupo de login social.
- `src/components/layout/BackgroundEffects.jsx`: glows do fundo.
- `src/index.css`: Tailwind v4 e design tokens (`navy-*`, `yellow-*`, `auth-slate`, `auth-red`).

## Fluxo

A troca entre Sign In e Sign Up acontece por `useState` em `AuthPage`, sem recarregar a página. Cada formulário mantém seu próprio estado controlado, valida os campos no submit, exibe mensagens de erro e simula 900ms de carregamento antes do aviso demonstrativo.

## Identidade visual

Fundo `#000814`, superfícies navy translúcidas, acento amarelo `#ffd60a`, título `#ffe345`, texto secundário `#aab8d0`. Card de 480px, campos e CTA de 56px, botões sociais de 56 × 56px.

## Capturas

| Sign Up | Sign In |
| --- | --- |
| ![Sign Up](docs/sign-up.jpg) | ![Sign In](docs/sign-in.jpg) |

## Referência visual

- [Figma — Authentication Forms — React + Tailwind](https://www.figma.com/design/M9uYIV5AskfRFf2VgmtYwJ?node-id=2-29)
- [Notion — Aula 12](https://app.notion.com/p/Aula-12-Authentication-Forms-React-Tailwind-9f402c506185837ebcc301865de9a6c1)

## Segurança

Nenhuma senha é gravada no `localStorage` nem escrita no console. Nenhum dado é enviado a um servidor.
