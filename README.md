# Pagaia Cam 3D

Corrida de kayak em 3D controlada pelo corpo: a câmara do computador vê as tuas remadas e o atleta repete-as no rio.

## Como jogar

- **No navegador:** abre o `index.html` no Chrome, Edge ou Safari.
- **No Windows:** descarrega o `PagaiaCam3D.exe` na página *Releases* deste repositório e abre-o.

1. Afasta-te 1,5 a 2 m da câmara, com a parte de cima do corpo à vista.
2. Segura um cabo de vassoura como se fosse uma pagaia.
3. Rema à esquerda e à direita, alternando. Remar sempre do mesmo lado faz curva.

Sem câmara: teclas ← / → (ou A / D), ou toques no lado esquerdo/direito do ecrã.
Tecla **V** (ou botão *Ver adversários*): vista de cima com todos os barcos.

## Opções

- Distância: 200, 500 ou 1000 m
- Adversários: Fácil, Normal, Difícil, Campeão
- Cor do kayak e modelo 3D próprio (ficheiro `.glb`)
- Sensibilidade da câmara

## Ficheiros

| Ficheiro | O que é |
|---|---|
| `index.html` | O jogo completo (o motor 3D Three.js vem incluído, funciona sem internet) |
| `pagaia-2d.html` | A primeira versão, em 2D vista de cima |
| `desktop/` | O necessário para criar o `.exe` para Windows (Electron) |

## Criar o `.exe` de novo

Precisa de [Node.js](https://nodejs.org). Na pasta `desktop`:

```
npm install
npm run build
```

O ficheiro aparece em `desktop/dist/PagaiaCam3D.exe`.

## Créditos

Motor 3D: [three.js](https://threejs.org) r128 (licença MIT).
