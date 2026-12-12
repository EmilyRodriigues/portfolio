# Portfólio da Emily 💜

\
## Rodar no seu computador

```bash
npm install
npm start          # abre em http://localhost:4200
```


## Onde mudar cada coisa

| O que | Arquivo |
|---|---|
| Textos, trajetória, projetos, links e tecnologias | `src/app/data/portfolio.data.ts` |
| Cores do site (tema lilás) | `src/styles.scss` (variáveis `--lilac`, `--pink`...) |
| Cores da bonequinha (pele, cabelo, olhos, moletom) | `src/app/three/avatar.ts` → `AVATAR_CORES` |
| Poses e animações da bonequinha | `src/app/three/avatar.ts` → `POSES` e `update()` |
| Cenas 3D de cada seção (mesa, cubos, câmera) | `src/app/three/world.ts` → `STAGES` |
| Mesa, monitor, cadeira e cubos | `src/app/three/props.ts` |
| Seções da página | `src/app/sections/*.ts` |

## Como a cena muda com a rolagem

Cada `<section>` em `src/app/app.ts` tem um `data-stage`:

- `hero`: a bonequinha de perto, seguindo o mouse com o olhar
- `desk`: sentada digitando na mesa (de vez em quando ela olha para você)
- `social`: entre os cubos do LinkedIn e do GitHub, dando tchau
- `contato`: de corpo inteiro, acenando
- `hidden`: a cena some e a renderização pausa para poupar bateria
