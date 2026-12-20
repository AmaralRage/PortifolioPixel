# Portfólio Pixel · Lucas Amaral

Portfólio em pixel art feito com **React + Vite**.

## Rodar no seu computador
```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/
```

## Onde mexer
| Arquivo | O que tem |
|---|---|
| `src/data.js` | Textos, skills, experiências, projetos, ficha e código do terminal |
| `src/components/` | Hud (topo), Hero, Scene (Lucas + cachorro), Sections (seções) |
| `src/styles.css` | Todas as cores, fontes e animações (os temas ficam no topo) |
| `src/assets/` | `char.png` (você e o cachorro) e `av.png` (avatar) |

## Publicar no GitHub Pages
1. Crie o repositório (ex.: `AmaralRage.github.io`) e envie estes arquivos para a branch `main`.
2. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. A cada `git push` o site é construído e publicado sozinho (veja a aba **Actions**).
