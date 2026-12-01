# Aloha Beach Sports — site

Next.js 16 (App Router) + TypeScript + GSAP (ScrollTrigger, SplitText, CustomEase) + Lenis.
Identidade, fotos, textos, preços e contatos extraídos do Instagram **@aloha.bs**.

## Rodar

O Node.js foi instalado localmente em `~/.local/node`. Em um terminal novo:

```bash
export PATH="$HOME/.local/node/bin:$PATH"
npm install        # só na primeira vez
npm run dev        # http://localhost:3000
npm run build && npm start   # produção
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Telefones, endereço, iFood, Instagram, menu | `src/data/site.ts` |
| Preços do Day Use / Clube | `PLANS` em `src/components/DayUse.tsx` |
| Modalidades | `SPORTS` em `src/components/Sports.tsx` |
| Agenda de eventos | `AGENDA` em `src/components/Events.tsx` |
| Cardápio | `MENU` em `src/components/Kitchen.tsx` |
| Cores e fontes | `src/styles/base.css` (`:root`) |

## Mídias

- Originais baixados do Instagram: `referencias/instagram/`
- Recortes e tratamento (bola recortada e ampliada, logo vetorizado em máscara, fotos sem os textos das artes): `npm run media` → `public/media/`, `public/brand/`, ícones em `src/app/`.

Para trocar uma foto, coloque o original em `referencias/instagram/` e ajuste o recorte em `scripts/process-media.mjs`.

## Animações

1. **Hero** — a bola de futevôlei cai do céu, afunda na areia (ease "sand") e levanta poeira; fundo com profundidade de campo; parallax no mouse.
2. **Bola acompanha a rolagem** — sai da hero e *rola* (rotação = distância ÷ circunferência) até pousar na areia do manifesto, onde a sombra de contato aparece.
3. **Manifesto** acende palavra a palavra; números contam.
4. **Esportes** — palco fixo com cortinas (clip-path) no desktop; fotos que abrem por rolagem no celular.
5. **Day Use** — mural com parallax, preços em vidro (glass dosado), Niltão com revelação.
6. **Arena** — seção presa: a janela se abre até virar uma faixa panorâmica.
7. **Cozinha** — colagem com parallax em velocidades diferentes.
8. **Eventos** — faixas que aceleram com a velocidade da rolagem.

Tudo respeita `prefers-reduced-motion`.

## Fotos e vídeos de banco (licença livre, uso comercial permitido)

Originais em `referencias/unsplash/` e `referencias/videos/`; versões web geradas por `npm run media` (fotos) e ffmpeg (vídeos, em `public/media/video/`).

| Arquivo | Fonte |
| --- | --- |
| Bola amarela e preta (`ball.webp`) | Unsplash — https://unsplash.com/photos/a-yellow-and-black-soccer-ball-on-grass-1EZR0TV4HVY |
| Silhuetas ao pôr do sol | Unsplash — Jannes Glas, https://unsplash.com/photos/0NaQQsLWLkA |
| Rede ao pôr do sol (Day Use) | Unsplash — Shea Rouda, https://unsplash.com/photos/YCJoGdoQTgQ |
| Jogo na praia (Futevôlei) | Unsplash — Elizeu Dias, https://unsplash.com/photos/-Vae5P6v-aI |
| Vôlei (camisa amarela e preta) | Unsplash — Ildar Garifullin, https://unsplash.com/photos/UPjZWkyZ6aw — composta com o mural da Aloha no fundo e o logo na camisa (`npm run volei`) |
| Beach tennis | Unsplash — Yohann Fernandes, https://unsplash.com/photos/uvfnNME8NS0 |
| Peteca / Funcional / Aulas (pôr do sol) | Unsplash — Frank Huang (v22HQ78Xc9o), Gabriel Dalton (xe4Gf0wm87I), Micah McKerlich (WNMfEYSlyUY) |
| Vídeo hero desktop | Pexels — https://www.pexels.com/video/silhouetted-beach-volleyball-at-sunset-40175612/ |
| Vídeo hero mobile | Pexels — https://www.pexels.com/video/sunset-beach-volleyball-scene-with-palm-trees-28857254/ |
| Vídeo futevôlei (altinha) | Pexels — https://www.pexels.com/video/beach-volleyball-game-at-sunset-38487999/ |

Logo, mural, arena aérea, Niltão, cardápio e Espaço Kids continuam sendo as imagens originais da Aloha.

## Vídeos originais da Aloha

Ficam em `referencias/` (futvolei.mp4, beach tenis.mp4, chopp.mp4, drinks.mp4, almoço.mp4). `npm run videos` recorta textos/logos aplicados na edição, comprime (720p, sem áudio) e gera os posters em `public/media/video/`. Trechos e recortes de cada vídeo ficam em `scripts/process-videos.mjs`.

| Vídeo | Onde aparece |
| --- | --- |
| futvolei | Esportes › Futevôlei |
| beach tenis | Esportes › Beach Tennis |
| chopp | Bar & Restaurante › Chopp |
| drinks | Bar & Restaurante › Drinks |
| almoço | Almoço & Delivery (story vertical) |
| quadra2 (15,2–16,3 s) | Esportes › Vôlei — câmera lenta interpolada |
| quadra2 (17,4–18,3 s) | Esportes › Funcional — câmera lenta interpolada |
| quadra2 (65,1–68,4 s) | Fundo da hero — drone tratado por `npm run drone` (estabilização, câmera lenta interpolada, cor, nitidez, loop vai-e-volta) |

Ordem do site: Hero → Apresentação → Esportes → Day Use → Aulas → Espaço Kids → Bar & Restaurante → Almoço & Delivery → Eventos → Visite.
