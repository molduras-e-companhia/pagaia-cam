# 🛶 Pagaia Cam 3D

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Plataformas](https://img.shields.io/badge/plataformas-Web%20%7C%20Windows%20%7C%20Android%20%7C%20iOS-blue)
![Contribuições bem-vindas](https://img.shields.io/badge/contribui%C3%A7%C3%B5es-bem--vindas-orange)

> ▶️ **Jogar já no browser / Play now in your browser:** https://molduras-e-companhia.github.io/pagaia-cam/

**PT** · Corrida de kayak em 3D controlada pelo corpo: a câmara do computador vê as tuas remadas e o atleta repete-as no rio. Criado por um atleta federado de canoagem do Clube Naval de Sesimbra.
**EN** · A 3D kayak race you control with your body: your webcam tracks your paddle strokes and the athlete on screen copies them. [English summary below ↓](#-english)

[Contribuir / Contributing](CONTRIBUTING.md) · [Licença / License](LICENSE)

## Como jogar

- **No navegador:** abre o `index.html` no Chrome, Edge ou Safari.
- **No Windows:** descarrega o [`PagaiaCam3D.exe`](https://github.com/molduras-e-companhia/pagaia-cam/raw/main/download/PagaiaCam3D.exe) e abre-o.
- **No Android (app a sério):** descarrega o [`PagaiaCam3D.apk`](https://github.com/molduras-e-companhia/pagaia-cam/raw/main/download/PagaiaCam3D.apk) e instala-o (o Android pede para permitir a instalação desta fonte).
- **No iPhone (app a sério):** precisa de um Mac com Xcode; ver [`mobile/COMO-INSTALAR-NO-IPHONE.md`](mobile/COMO-INSTALAR-NO-IPHONE.md).
- **No telemóvel (app pelo site):** abre https://molduras-e-companhia.github.io/pagaia-cam/ e instala:
  - **Android (Chrome):** menu ⋮ → *Instalar aplicação* (ou *Adicionar ao ecrã principal*)
  - **iPhone (Safari):** botão Partilhar → *Adicionar ao ecrã principal*

  Fica com ícone, abre em ecrã inteiro e funciona sem internet. Põe o telemóvel deitado e apoiado, com a câmara da frente virada para ti.

1. Afasta-te 1,5 a 2 m da câmara, com a parte de cima do corpo à vista.
2. Segura um cabo de vassoura como se fosse uma pagaia.
3. Rema à esquerda e à direita, alternando. Remar sempre do mesmo lado faz curva.

Sem câmara: teclas ← / → (ou A / D), ou toques no lado esquerdo/direito do ecrã.
Tecla **V** (ou botão *Ver adversários*): vista de cima com todos os barcos.

## Provas

| Prova | Distâncias | Percurso |
|---|---|---|
| **Pista** | 200 m, 500 m, 1000 m | Sempre a direito, água parada, uma pista por barco marcada com boias (vermelhas nos últimos 50 m), bancada na meta |

**Regra da pista:** se o centro do teu barco passar a linha de boias da tua pista, aparece um aviso com contagem; ao fim de **3 segundos fora** és **desclassificado (DSQ)**. Pode ser desligada no menu. Os barcos também chocam entre si: bater nos outros custa tempo.

| **Fundo** | 2 km, 4 km, 6 km | Rio com curvas e pedras, placas a cada 500 m, **boias de passagem obrigatória** (lado errado = +10 s) e **portagens** (1, 2 ou 3): sais da água e corres com o barco à cabeça à volta de uma barragem — cada toque/remada é uma passada |

## Modo treino (deteção do corpo)

Com a câmara, o jogo usa o **MediaPipe Pose** (Google) para encontrar ombros, cotovelos, pulsos e ancas.
A linha entre os pulsos é a "pagaia": quando inclina para um lado, conta uma remada desse lado.

- **Ao vivo:** cadência (remadas/min), equilíbrio esquerda/direita e rotação do tronco
- **No fim da prova:** remadas, cadência média e máxima, equilíbrio, amplitude por lado, rotação do tronco, gráfico da cadência ao longo da prova e histórico dos últimos treinos
- **Exportar:** botão *Exportar treino (CSV)*, abre no Excel (cada remada com tempo, lado, amplitude e rotação)

A deteção avançada funciona pelo site (GitHub Pages) e pelo `.exe`. Se abrires o `index.html` com dois cliques, o navegador bloqueia-a e o jogo usa o modo simples (deteção de movimento).
Remadas mais amplas dão mais velocidade ao barco.

## Sensores Bluetooth

Menu › *Sensores Bluetooth*. Funciona no **Chrome/Edge (PC ou Android)** e no `.exe`. No iPhone não funciona.

- **Relógio (frequência cardíaca):** no Garmin (ex.: Forerunner 255) ativa *Transmitir frequência cardíaca*. O jogo mostra a FC e a zona (Z1–Z5, a partir da FC máxima que indicares) e, no fim, a média, a máxima e o tempo em cada zona. Funciona em qualquer modo.
- **RowErg Concept2 (monitor PM5):** liga o PM5 em modo Bluetooth e escolhe *Jogar com RowErg*. O barco anda à **velocidade real** medida pelo PM5. Mostra potência (W), ritmo /500 m e cadência; a direção é automática. Se usares uma cinta cardíaca ligada ao PM5, a FC também aparece.

O CSV exportado inclui FC, potência e cadência do PM5 em cada remada.

## Modo de 2 jogadores

Botões *2 jogadores · teclado/toques* e *2 jogadores · câmara* no menu. Ecrã dividido (lado a lado na horizontal, um em cima do outro na vertical), uma câmara por jogador.
- **Teclado:** Jogador 1 com A / D, Jogador 2 com ← / →
- **Toques:** cada jogador toca na sua metade do ecrã
- **Câmara:** dois atletas lado a lado (o da esquerda é o J1); precisa da deteção avançada (site ou app)

## Jogo online (cada um no seu telemóvel)

Menu › *Jogar online*. Um cria a sala e recebe um código de 5 letras; o outro escreve o código em *Entrar numa sala*. Quem cria a sala escolhe a prova, a distância e o nível; cada um escolhe o seu controlo (toques/teclado ou câmara).
- Ligação direta entre os aparelhos (WebRTC, biblioteca [PeerJS](https://peerjs.com), licença MIT, em `vendor/peerjs/`). O serviço público do PeerJS só serve para os aparelhos se encontrarem.
- Cada aparelho simula o seu barco e envia a posição 15x por segundo; quem criou a sala comanda os adversários do computador.
- Funciona entre site, Android, iPhone e Windows. Algumas redes (empresas, escolas, certas redes móveis) bloqueiam ligações diretas.
- Sem pausa (a corrida é ao mesmo tempo nos dois) e sem recordes.

## Som

Remadas, água, contagem de partida, público na meta, choques e avisos — sintetizados no próprio jogo (sem ficheiros de som). Pode ser desligado no menu ou na pausa.

## Opções

- Prova e distância (ver acima)
- Adversários: Fácil, Normal, Difícil, Campeão
  - Em cada prova, cada adversário tem uma **forma do dia** e uma **estratégia** (arranque forte, constante ou final forte); quem é o mais rápido muda de prova para prova.
  - **Adaptação à tua forma** (pode ser desligada): usa o teu melhor tempo recente nessa prova/distância/modo. Normal = ao teu nível; Difícil = 2% melhor; Campeão = 4% melhor. O Fácil fica fixo.
- Cor do kayak e modelo 3D próprio (ficheiro `.glb`)
- Sensibilidade da câmara

## Ficheiros

| Ficheiro | O que é |
|---|---|
| `index.html` | O jogo completo (o motor 3D Three.js vem incluído, funciona sem internet) |
| `pagaia-2d.html` | A primeira versão, em 2D vista de cima |
| `desktop/` | O necessário para criar o `.exe` para Windows (Electron) |
| `download/` | O `.exe` (Windows), o `.apk` (Android) e o `.aab` (para a Google Play) |
| `mobile/` | Projeto das apps Android e iPhone (Capacitor), com Bluetooth nativo |
| `manifest.json`, `sw.js`, `icon-*.png` | O que torna o jogo instalável no telemóvel |
| `vendor/mediapipe/` | Deteção do corpo (MediaPipe, licença Apache-2.0) |
| `privacy.html` | Política de privacidade (para as lojas) |
| `store/` | Textos, imagens e guia para publicar na Google Play e na App Store |

## Criar o `.exe` de novo

Precisa de [Node.js](https://nodejs.org). Na pasta `desktop`:

```
npm install
npm run build
```

O ficheiro aparece em `desktop/dist/PagaiaCam3D.exe`.

## Criar o `.apk` de novo

Precisa de Node.js, Java 21 e Android SDK (35). Na pasta `mobile`:

```
npm install
npm run build
```

A app sai em `mobile/android/app/build/outputs/apk/release/`. Para ser assinada com a mesma chave (necessário para atualizar a app já instalada), coloca `mobile/android/keystore.properties` a apontar para a chave `pagaia-cam-release.jks`. A chave **nunca** vai para o GitHub.

## Créditos

Motor 3D: [three.js](https://threejs.org) r128 (licença MIT).

---

## 🇬🇧 English

Built by a competitive sprint kayaker from Clube Naval de Sesimbra (Portugal) to train and play at home with nothing but a webcam and a broomstick.

**How to play:** stand 1.5–2 m from the camera with your upper body in view, hold a broomstick like a paddle and paddle left and right, alternating. No camera? Use ← / → (or A / D) or tap the sides of the screen. Press **V** for a top view of all boats.

**Features**
- 🏁 **Sprint track:** 200 / 500 / 1000 m with lane buoys and optional disqualification
- 🌊 **River marathon:** 2 / 4 / 6 km with bends, rocks, mandatory buoys and portages
- 📈 **Training mode:** MediaPipe Pose measures stroke rate, left/right balance and trunk rotation; end-of-race report, history and CSV export
- ❤️ **Bluetooth sensors:** heart-rate straps, Garmin watches and Concept2 RowErg (real speed drives the boat) on Chrome/Edge and the Windows app
- 👥 **Multiplayer:** local split-screen and online play with a room code (WebRTC via PeerJS)
- ⚙️ **Options:** adaptive AI difficulty, kayak colours, custom `.glb` models, camera sensitivity, synthesized sound

**Platforms:** browser (installable PWA) · Windows (Electron) · Android · iOS (Capacitor).

## 🤝 Contribuir / Contributing

Contribuições são muito bem-vindas, mesmo pequenas! / All contributions are welcome, even small ones!
Vê as issues [`good first issue`](https://github.com/molduras-e-companhia/pagaia-cam/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) e lê o [CONTRIBUTING.md](CONTRIBUTING.md). Issues and PRs can be in Portuguese or English.

## 📜 Licença / License

[MIT](LICENSE) © 2026 Bernardo Almeida. Os componentes de terceiros mantêm as suas licenças / Third-party components keep their own licenses.
