# Bateria Guia

Bateria eletrônica para acompanhar quem está tocando. Funciona como um
metrônomo, mas em vez do "tic-tac" toca uma bateria de verdade: bumbo, caixa,
aro, chimbal (fechado, aberto e no pé), prato de ataque, prato de condução
(com cúpula), dois tons e surdo.

- **41 ritmos** em 7 grupos: Rock e Pop, Brasileiros (samba, pagode, bossa nova,
  baião, xote, arrasta-pé, sertanejo, axé, marchinha), Black music (funk, soul,
  disco, hip hop, reggae, reggaeton), Latinos (bolero, cha-cha-chá, salsa, rumba),
  Jazz e Blues (shuffle, blues 12/8, swing), Compassos ternários (valsa, valsa
  jazz, 6/8) e Treino (metrônomo no aro, só chimbal, bumbo e caixa).
- **Andamento de 30 a 260 BPM**, com nome italiano (Largo, Adagio, Allegro…),
  botões −/+ (segure para correr), barra, atalhos e "toque o tempo".
- **Desenho da bateria** que acende cada peça na hora em que ela é tocada.
  Tocando no desenho, você ouve cada peça.
- Contagem antes de começar, prato no início, virada a cada 4 ou 8 compassos,
  e botões para desligar instrumentos (para você tocar a parte que quiser).
- A grade "A levada" mostra o que cada peça toca, com o passo atual marcado.

Visual no mesmo padrão do Flauta Guia e do Flauta Doce Guia: abertura animada,
apresentação, telas Início, Tocar, Ritmos, Ajustes e Guia com navegação embaixo.
Imagens geradas por `tools/gerar-imagens.cjs` e ícones por `tools/gerar-icone.cjs`.

Todos os sons são gerados pelo próprio app (Web Audio), sem arquivos de áudio.
O agendador de tempo é o mesmo do metrônomo do Flauta Guia.

Para testar no computador: `npm run serve` e abra http://localhost:8123.

APK: https://github.com/fernandobacelar-eng/Jogo-de-Corrida/releases/download/bateria/bateria-guia.apk
