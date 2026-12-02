# Instalar o Pagaia Cam 3D no iPhone (com o Mac)

Tempo: cerca de 20 minutos da primeira vez, depois 2 minutos.

## 1. Preparar o Mac (só da primeira vez)

1. Instala o **Xcode** a partir da App Store do Mac (é grande, pode demorar). Abre-o uma vez e aceita o que ele pedir.
2. Instala o **Node.js** (versão LTS) em https://nodejs.org
3. Abre a app **Terminal** e cola, um de cada vez:
   ```
   xcode-select --install
   sudo gem install cocoapods
   ```
   (Pede a palavra-passe do Mac. Se o segundo comando der erro, instala o Homebrew em https://brew.sh e usa `brew install cocoapods`.)

## 2. Descarregar o projeto

No Terminal:
```
cd ~/Desktop
git clone https://github.com/molduras-e-companhia/pagaia-cam.git
cd pagaia-cam/mobile
npm install
npm run ios
```
O último comando prepara tudo e abre o projeto no Xcode.

## 3. Instalar no iPhone

1. Liga o iPhone ao Mac com o cabo. No iPhone, toca em **Confiar**.
2. No iPhone: **Definições › Privacidade e segurança › Modo de programador** → ativa e reinicia.
3. No Xcode, à esquerda, clica em **App** (ícone azul) › separador **Signing & Capabilities**:
   - **Team:** escolhe a tua conta Apple (se não aparecer: *Add an Account…* e entra com o teu Apple ID).
   - Se der erro no *Bundle Identifier*, muda `pt.pagaiacam.app` para algo único, por exemplo `pt.pagaiacam.oteunome`.
4. Lá em cima, escolhe o **teu iPhone** como destino e carrega no **▶︎**.
5. Da primeira vez, no iPhone: **Definições › Geral › VPN e gestão de dispositivos** → toca na tua conta → **Confiar**.

Pronto: o ícone do kayak aparece no iPhone. Câmara e Bluetooth (relógio e RowErg) pedem autorização na primeira vez.

## Notas

- **Com Apple ID grátis**, a app deixa de abrir ao fim de **7 dias**: liga outra vez ao Mac e carrega no ▶︎.
- **Com conta Apple Developer (99 €/ano)** dura um ano e podes distribuir pelo **TestFlight** (outras pessoas instalam com um convite) ou publicar na **App Store**.
- Para atualizar a app depois de mudanças no jogo: `git pull` e `npm run ios`, depois ▶︎ no Xcode.
