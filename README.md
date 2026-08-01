# Ecologic — Landing Page

Landing page premium da Ecologic (Design & Audiovisual). Site estático puro —
HTML, CSS e JavaScript. Sem Node, sem npm, sem build.

## Como usar
Abra `index.html` direto no navegador, ou publique a pasta inteira no GitHub Pages.
Não é necessário nenhum passo de build. É necessário estar conectado à internet
ao visualizar (o site carrega GSAP, Lenis e GLightbox via CDN — a fonte Almarena
Neue já vem embutida no projeto, sem depender de internet).

## Publicar no GitHub Pages
1. Suba todo o conteúdo desta pasta para a raiz do repositório (branch `main`).
2. No repositório: **Settings → Pages → Source: "Deploy from a branch"**, branch `main`, pasta `/ (root)`.
3. O arquivo `.nojekyll` (oculto) já está incluído — **não remova**. Sem ele, o
   GitHub Pages processa o site com Jekyll por padrão, o que pode gerar uma
   página em branco em vez da Landing Page.

## Estrutura
```
/
├── index.html
├── style.css
├── main.js
├── README.md
│
└── assets/
    ├── images/     → portfólio (16 artes), equipe, clientes, capas dos Reels — tudo em WebP
    ├── videos/     → vídeo do Hero + 8 Reels do portfólio audiovisual, com áudio
    ├── icons/      → logo, favicons, ícones de Instagram/WhatsApp
    ├── textures/   → folha real e texturas usadas nas decorações
    └── fonts/      → Almarena Neue (8 pesos, .otf), self-hosted
```

## Otimizações desta versão
- **Imagens em WebP** — todas as artes, fotos de equipe/clientes e texturas
  foram convertidas de JPG/PNG para WebP, reduzindo o peso total de imagens
  de ~7,4MB para ~2,8MB sem perda perceptível de qualidade.
- **Vídeos comprimidos** — nenhum vídeo passa de ~6MB (o maior tem 89 segundos
  de duração). Todos mantêm áudio e duração completa.
- **Sem arquivos de desenvolvimento** — pasta `preview/`, scripts auxiliares e
  qualquer arquivo usado só durante a produção foram removidos. Só ficou o
  necessário para a página funcionar.
- **Projeto inteiro: ~35MB** (era 87MB nas primeiras versões).

## Bibliotecas usadas (via CDN)
- **GSAP + ScrollTrigger** — animações e revelações no scroll
- **Lenis** — scroll suave
- **GLightbox** — lightbox da galeria de design

## Notas
- O carrossel de vídeos usa rolagem nativa em CSS (sem depender de biblioteca
  externa) — mais confiável em qualquer ambiente de publicação.
- Ao clicar em um vídeo do portfólio, ele abre num modal e toca por completo, com áudio.
- Todas as animações usam `transform`/`opacity` (GSAP), para manter a rolagem fluida.
- `prefers-reduced-motion` é respeitado em todas as animações.
