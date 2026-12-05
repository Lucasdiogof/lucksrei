# Vídeo de vitrine — Jardim Feliz

Animação HTML determinística (`window.draw(t)`), 720×720, 30 fps, 50 s em loop, sem áudio. Não é publicada: `tools/` está no `.assetsignore`.

- Idioma pela URL: `index.html?lang=pt-BR|en|es`. Os textos traduzidos ficam no mapa `TXT` do próprio `index.html`; o dicionário de revisão é `tools/video-i18n/jardim-feliz.json`.
- Renderizar (precisa de `playwright-core` e do Chrome instalados, e do ffmpeg no PATH ou no caminho do `render.mjs`):
  `T=50 Q="?lang=en" OUT=jf-en.mp4 node render.mjs`
- Prévia de instantes: `Q="?lang=es" node sheet.mjs saida.png 7 23 33.5`
- Finais do site: `bash tools/video-i18n/build-finals.sh jardim-feliz <locale> jf-<locale>.mp4 7`
- Nomes de exemplo por idioma iguais aos das screenshots do case (Miss Fern / Doña Helecho).
