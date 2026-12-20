# Portfólio Pixel · Lucas Amaral

Um portfólio pessoal com visual inspirado em jogos 2D e pixel art. Feito para apresentar minha trajetória como desenvolvedor, minhas habilidades e projetos de um jeito leve e interativo.

## Uma experiência em estilo retrô

Explore o portfólio como se estivesse avançando por um jogo:

- Conheça um pouco sobre mim, minha formação e experiência profissional.
- Veja minhas habilidades e projetos em fases e fichas de personagem.
- Interaja com a cena em pixel art: clique no Lucas ou no cachorro para descobrir suas falas.
- Troque entre os temas pôr do sol, noite e neon. A escolha fica salva no navegador.
- Navegue pelas seções pelo menu fixo e acompanhe seu progresso pela página.
- Encontre meus canais de contato no fim da jornada.

## Tecnologias

- React
- Vite
- JavaScript e CSS
- GitHub Actions para publicação no GitHub Pages

## Executar localmente

Você precisa ter o Node.js instalado. Depois, na pasta do projeto:

```bash
npm ci
npm run dev
```

O Vite vai mostrar no terminal o endereço local para abrir no navegador. Para gerar e conferir a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

| Caminho | Conteúdo |
| --- | --- |
| `src/data.js` | Textos, habilidades, experiências, projetos, temas e navegação |
| `src/components/` | Componentes da interface e das seções do portfólio |
| `src/hooks.js` | Efeitos reutilizáveis, como animações e interações |
| `src/styles.css` | Estilos, temas, layout responsivo e animações |
| `src/assets/` | Imagens em pixel art usadas na página |
| `.github/workflows/deploy.yml` | Build e publicação automatizada |

## Publicação

O projeto já tem um workflow para publicar no GitHub Pages. No repositório, configure **Settings → Pages → Build and deployment → Source: GitHub Actions**. Depois disso, cada atualização enviada à branch `main` inicia o build e a publicação automaticamente.

---

Feito por **Lucas Amaral** com React, pixels e um cachorro como parceiro de missão.
