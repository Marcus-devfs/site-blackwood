# THE LAST COUNTY — site

Landing page do jogo independente **THE LAST COUNTY**. O projeto Unity continua em [fps-blackwoord](https://github.com/Marcus-devfs/fps-blackwoord). Este repositório é só o site.

O texto usa o que já está no jogo: README, missões e os capítulos no código (`StoryContent`, `Chapter2`, `Chapter3`). As imagens são capturas reais publicadas na release `linux-preview`. Não há backend.

## Rodar localmente

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev
```

O Vite mostra o endereço local, em geral `http://localhost:5173`.

## Gerar a versão de produção

```bash
npm run build
npm run preview
```

A pasta `dist/` é o site estático. O `base` do Vite é `./`, então os arquivos funcionam no GitHub Pages sem ajuste de caminho.

## Publicar no GitHub Pages

O workflow `.github/workflows/pages.yml` publica o site quando recebe um push na branch `main`. Ele não cria release do jogo e não mexe no repositório do Unity.

1. Envie este repositório para `https://github.com/Marcus-devfs/site-blackwood`, branch `main`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Source: GitHub Actions**.
4. O próximo push em `main` (ou a ação **Publicar site**, disparada à mão) gera o site.
5. O endereço previsto é `https://marcus-devfs.github.io/site-blackwood/`.

Se o domínio for outro, atualize a URL canônica e as tags Open Graph em `index.html`.

## Atualizar o download

Os dados da versão ficam em `src/content.ts`, no objeto `release`.

- O botão **Baixar para macOS** abre `https://github.com/Marcus-devfs/fps-blackwoord/releases/latest`.
- As duas releases atuais são pré-releases. Por isso o GitHub redireciona `/releases/latest` para a lista de releases, e não marca um “Latest” estável.
- O segundo botão baixa direto `TheLastCounty-Mac.zip` da tag `mac-latest`.
- Plataforma confirmada: macOS 13 ou superior, Apple Silicon (arm64). Não anuncie Windows sem um build real.

Quando sair uma release nova, troque tag, commit, data e, se o nome do arquivo mudar, a URL do zip.

## Trocar imagens

Coloque JPEG em `public/images/` e registre em `src/content.ts` (`shots` e, se for para a galeria, `gallery`). Use captura do jogo. Não substitua por foto genérica.

Os prints originais do Mac ficam em `public/prints/`. O site usa cópias comprimidas (`live-*.jpg`). O build publicado não inclui os PNG originais.

A galeria amplia a imagem no clique, com setas e Esc para fechar.
