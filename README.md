# Pagaia Cam 3D

Corrida de kayak em 3D controlada pelo corpo: a câmara do computador vê as tuas remadas e o atleta repete-as no rio.

## Como jogar

- **No navegador:** abre o `index.html` no Chrome, Edge ou Safari.
- **No Windows:** descarrega o [`PagaiaCam3D.exe`](https://github.com/molduras-e-companhia/pagaia-cam/raw/main/download/PagaiaCam3D.exe) e abre-o.
- **No telemóvel (como app):** abre https://molduras-e-companhia.github.io/pagaia-cam/ e instala:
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
| **Fundo** | 2 km, 4 km, 6 km | Rio com curvas e pedras, placas a cada 500 m |

## Opções

- Adversários: Fácil, Normal, Difícil, Campeão
- Cor do kayak e modelo 3D próprio (ficheiro `.glb`)
- Sensibilidade da câmara

## Ficheiros

| Ficheiro | O que é |
|---|---|
| `index.html` | O jogo completo (o motor 3D Three.js vem incluído, funciona sem internet) |
| `pagaia-2d.html` | A primeira versão, em 2D vista de cima |
| `desktop/` | O necessário para criar o `.exe` para Windows (Electron) |
| `download/` | O `.exe` pronto a descarregar |
| `manifest.json`, `sw.js`, `icon-*.png` | O que torna o jogo instalável no telemóvel |

## Criar o `.exe` de novo

Precisa de [Node.js](https://nodejs.org). Na pasta `desktop`:

```
npm install
npm run build
```

O ficheiro aparece em `desktop/dist/PagaiaCam3D.exe`.

## Créditos

Motor 3D: [three.js](https://threejs.org) r128 (licença MIT).
