# Domínio erlimar.com no GitHub Pages

Passo a passo para apontar `erlimar.com` para o site do zero, por exemplo depois de trocar de registrador. Os valores foram conferidos na documentação oficial do GitHub Pages em dezembro de 2026:

- [Gerenciar um domínio personalizado](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Verificar o domínio](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [Proteger o site com HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

Se algum valor daqui divergir dessas páginas, vale o que está nelas.

## Antes de começar

- O workflow [`deploy.yml`](../.github/workflows/deploy.yml) publica o site. Sem domínio, ele precisa de `SITE_BASE: /erlimar.com`, porque o site fica em `https://erlimar.github.io/erlimar.com/`; com o domínio cadastrado, essa linha sai.
- Em **Settings → Pages** do repositório, a origem (**Source**) é **GitHub Actions**.
- Até os textos de estreia serem aprovados, o site pode estar no domínio, mas sempre com o modo de prévia (`SITE_PREVIA`) ligado (spec `site/publicacao`).

A ordem importa: **verificar o domínio, cadastrá-lo no repositório e só então mexer no DNS.** Um domínio apontado para o GitHub sem estar cadastrado e verificado pode ser usado por outra conta para publicar um site (sequestro de domínio).

## 1. Verificar o domínio na conta

A verificação impede que qualquer outro repositório, de qualquer conta, publique em `erlimar.com` ou nos subdomínios dele.

1. No GitHub, clique na foto do perfil → **Settings** → na barra lateral, em "Code, planning, and automation", **Pages**. É a configuração do perfil, não a do repositório.
2. **Add a domain** → digite `erlimar.com` → **Add domain**.
3. O GitHub mostra um registro TXT. No DNS do domínio, crie:

   | Tipo | Nome | Valor |
   |---|---|---|
   | TXT | `_github-pages-challenge-erlimar` (ou seja, `_github-pages-challenge-erlimar.erlimar.com`) | o código que o GitHub mostrou |

4. Confira se o registro já responde:

   ```bash
   dig _github-pages-challenge-erlimar.erlimar.com +nostats +nocomments +nocmd TXT
   ```

5. Volte à tela e clique em **Verify**. Se tiver saído da tela, use o menu **⋯** ao lado do domínio → **Continue verifying** → **Verify**. O DNS pode levar até 24 horas para atualizar.

**Mantenha o registro TXT para sempre.** Sem ele, a verificação se perde.

## 2. Tirar o modo de prévia e cadastrar o domínio no repositório

Faça os dois passos juntos. Assim o site nunca fica no domínio com o prefixo da prévia.

1. Em [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml), apague a linha `SITE_BASE`, se existir. Faça o commit e o push na `main`.
   - Se os textos ainda não estão aprovados, mantenha `SITE_PREVIA: "1"`: o site fica no domínio, mas com `noindex` e o `robots.txt` bloqueando tudo. Foi o que aconteceu na estreia (design D10 da mudança `fundar-site`).
   - Depois da aprovação, apague também `SITE_PREVIA: "1"` (e o bloco `env:`, se ficar vazio). As páginas deixam de ter `noindex`, e o `robots.txt` passa a liberar a indexação e a apontar para o sitemap.
2. No repositório, **Settings → Pages → Custom domain**: digite `erlimar.com` e clique em **Save**.

Com publicação por GitHub Actions, **não é preciso arquivo `CNAME`** no repositório nem no artefato: o domínio fica só nas opções do Pages.

## 3. Configurar o DNS

No painel do registrador:

1. **Apague os registros antigos** de `erlimar.com` e `www.erlimar.com` (A, AAAA, CNAME, ALIAS ou ANAME, inclusive os que o registrador cria sozinho). Registros a mais impedem o certificado HTTPS. Não mexa no TXT da verificação.
2. Crie os registros:

   | Tipo | Nome | Valor |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `erlimar.github.io` |

   O CNAME do `www` aponta para `erlimar.github.io`, **sem** o nome do repositório. Com os dois apontados, o GitHub redireciona `www.erlimar.com` para `erlimar.com` sozinho.

3. **Não use registros curinga** (`*.erlimar.com`). Eles abrem caminho para sequestro de subdomínios, mesmo com o domínio verificado.

## 4. Conferir o DNS

A propagação pode levar até 24 horas.

```bash
dig erlimar.com +noall +answer -t A        # os quatro IPs 185.199.10x.153
dig erlimar.com +noall +answer -t AAAA     # os quatro 2606:50c0:800x::153
dig www.erlimar.com +nostats +nocomments +nocmd   # CNAME para erlimar.github.io
```

Nada além desses registros deve aparecer para `@` e `www`.

## 5. HTTPS

1. Depois que o DNS responder certo, o GitHub emite um certificado da Let's Encrypt. Quando ele fica pronto, aparece um sinal de confirmação ao lado do domínio em **Settings → Pages**.
2. Se depois de alguns minutos nada acontecer, clique em **Remove** ao lado do domínio, digite `erlimar.com` de novo e clique em **Save**.
3. Marque **Enforce HTTPS**. A opção pode levar até 24 horas para ficar disponível.

## 6. Conferir o site

```bash
curl -sI http://erlimar.com/ | grep -iE "^(HTTP|location)"
# HTTP/1.1 301 ... location: https://erlimar.com/

curl -sI https://www.erlimar.com/sobre/ | grep -iE "^(HTTP|location)"
# HTTP/2 301 ... location: https://erlimar.com/sobre/

curl -sI https://erlimar.com/ | head -1
# HTTP/2 200

curl -s https://erlimar.com/robots.txt
# User-agent: *  Allow: /  Sitemap: https://erlimar.com/sitemap.xml

curl -s https://erlimar.com/ | grep -c 'name="robots"'
# 0: a página inicial não tem mais noindex

curl -sI https://erlimar.github.io/erlimar.com/ | grep -i location
# location: https://erlimar.com/ (o endereço antigo da prévia redireciona)
```

## 7. Prévias nas redes

As redes guardam a prévia de um link por dias. Depois que o domínio estiver no ar, e sempre que mudar o título, a descrição ou a imagem de uma página já compartilhada:

- **LinkedIn:** abra o [Post Inspector](https://www.linkedin.com/post-inspector/), cole a URL e clique em **Inspect**. Isso força o LinkedIn a ler a página de novo.
- Confira se a prévia mostra a imagem 1200×630, o título e a descrição certos.

## Se algo der errado

- **"Domain is already taken" ao salvar:** outra conta cadastrou o domínio. Com o domínio verificado (passo 1), o GitHub libera o cadastro para você.
- **Certificado não sai:** quase sempre há registros a mais ou errados para `@` ou `www`. Refaça o passo 4.
- **Tirar o site do domínio:** remova o domínio em **Settings → Pages** **e** apague os registros A, AAAA e CNAME no DNS logo em seguida. Um domínio apontado para o GitHub sem site cadastrado fica exposto a sequestro.
