# Como publicar o Pagaia Cam 3D nas lojas

Nesta pasta tens tudo o que as lojas pedem:

| Ficheiro | Para quê |
|---|---|
| `TEXTOS-DA-LOJA.md` | Nome, descrições, palavras-chave e respostas aos questionários (PT e EN) |
| `play/` | Imagens para a Google Play: ícone 512×512, imagem de destaque 1024×500 e 5 capturas 1920×1080 |
| `appstore/` | 5 capturas 2868×1320 para a App Store (iPhone 6,9") |
| `../download/PagaiaCam3D.aab` | O ficheiro da app Android para enviar à Google Play |
| Política de privacidade | `https://molduras-e-companhia.github.io/pagaia-cam/privacy.html` |

---

## 🤖 Google Play (Android)

**Custo:** 25 dólares, pagos uma vez. **Tempo:** cerca de 1 hora + revisão da Google (de horas a alguns dias).

### 1. Criar a conta de programador
1. Vai a **https://play.google.com/console** e entra com a tua conta Google.
2. Escolhe **conta pessoal**, preenche os dados e paga os 25 dólares.
3. A Google pede para **verificar a identidade** (documento de identificação) e um telemóvel Android. Pode demorar alguns dias.
4. **Contas pessoais novas** têm de fazer um **teste fechado com pelo menos 12 pessoas durante 14 dias** antes de publicar para todos. Convida atletas e amigos do clube (ver passo 4).

### 2. Criar a app
1. Na Play Console: **Criar app**.
2. Nome: `Pagaia Cam 3D` · Idioma: Português (Portugal) · **Jogo** · **Gratuito**.
3. Aceita as declarações e carrega em **Criar app**.

### 3. Preencher a ficha da loja ("Configurar a app")
Segue a lista que a Play Console mostra. Usa os textos de `TEXTOS-DA-LOJA.md`:
- **Política de privacidade:** o endereço acima.
- **Acesso à app:** todas as funcionalidades sem restrições.
- **Anúncios:** não tem anúncios.
- **Classificação de conteúdo:** questionário → respostas no ficheiro dos textos.
- **Público-alvo:** 13 ou mais.
- **Segurança dos dados:** não recolhe nem partilha dados.
- **Ficha da loja principal:** nome, descrição curta e completa, **ícone** (`play/icone-512.png`), **imagem de destaque** (`play/destaque-1024x500.png`) e as **5 capturas** de `play/`.
- **Categoria:** Desporto.

### 4. Enviar a app (teste fechado → produção)
1. Menu **Testar e publicar › Testes › Teste fechado › Criar faixa**.
2. **Criar nova versão** e envia o ficheiro **`PagaiaCam3D.aab`** (está em `download/` no GitHub).
3. Na primeira vez, a Google pergunta sobre a **assinatura da app**: escolhe **"Assinatura de apps do Google Play"** (recomendado). A chave que te enviei (`pagaia-cam-release.jks`) fica como **chave de carregamento**: guarda-a, vais precisar dela para cada atualização.
4. Adiciona os testadores (emails) e envia para revisão.
5. Ao fim dos 14 dias com 12 testadores, pede o **acesso à produção** e publica.

---

## 🍎 App Store (iPhone)

**Custo:** 99 € por ano (Apple Developer Program). **Tempo:** cerca de 1 hora + revisão da Apple (normalmente 1 a 2 dias).

### 1. Inscrever-te no Apple Developer Program
1. Vai a **https://developer.apple.com/programs/enroll** e entra com o teu Apple ID.
2. Inscreve-te como **pessoa individual** e paga. A aprovação pode demorar até 48 h.

### 2. Criar a app no App Store Connect
1. Vai a **https://appstoreconnect.apple.com** › **Apps** › **+** › **Nova app**.
2. Plataforma **iOS** · Nome `Pagaia Cam 3D` · Idioma principal Português (Portugal).
3. **Bundle ID:** escolhe o mesmo do Xcode (`pt.pagaiacam.app`, ou o que usaste).
4. **SKU:** `pagaiacam3d`.

### 3. Enviar a app a partir do Xcode
1. No Mac, atualiza o projeto: no Terminal, `cd ~/Desktop/pagaia-cam`, `git pull`, `cd mobile`, `npm run ios`.
2. No Xcode, em **Signing & Capabilities**, escolhe a **equipa paga** (já não a "Personal Team").
3. Lá em cima, onde está o iPhone, escolhe **Any iOS Device (arm64)**.
4. Menu **Product › Archive**. Espera que termine.
5. Abre-se o **Organizer**: carrega em **Distribute App › App Store Connect › Upload** e segue os passos (deixa as opções por defeito).

### 4. Preencher a ficha e enviar para revisão
No App Store Connect, na app:
- **Capturas de ecrã (iPhone 6,9"):** as 5 imagens de `appstore/`.
- **Texto promocional, descrição, palavras-chave, subtítulo:** de `TEXTOS-DA-LOJA.md`.
- **URL de suporte:** `https://github.com/molduras-e-companhia/pagaia-cam`
- **URL da política de privacidade:** o endereço acima.
- **Privacidade da app:** *Dados não recolhidos*.
- **Classificação etária:** *Nenhum* em tudo → 4+.
- **Versão (build):** escolhe a que enviaste do Xcode.
- **Notas para a revisão:** "Jogo de kayak controlado pela câmara (análise só no aparelho) ou por toques. Para testar sem câmara, escolha 'Jogar com toques'."
- Carrega em **Enviar para revisão**.

### TestFlight (opcional, antes de publicar)
Depois do passo 3, a versão aparece em **TestFlight**: podes convidar atletas por email para testarem antes de a app sair na loja.

---

## Atualizar a app no futuro
- **Android:** cada nova versão precisa de um `versionCode` maior e de ser assinada com a mesma chave. Eu trato disso: só tens de enviar o novo `.aab` para a Play Console.
- **iPhone:** `git pull`, `npm run ios`, aumentar a versão em *General › Version/Build* no Xcode, e repetir **Product › Archive**.
