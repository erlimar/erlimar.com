# Proposta: preparar a máquina de trabalho

## Why

Hoje os pré-requisitos estão espalhados: o `CONTRIBUTING.md` cobre quem roda o build do site, o `brand/README.md` cobre quem regera a marca, e nada cobre a máquina onde o agente de IA trabalha. Essa máquina precisa de tudo ao mesmo tempo, porque o agente analisa e gera imagens, roda o build, regera a marca, gera PDFs e usa o OpenSpec. Várias dessas ferramentas foram instaladas à mão no Ubuntu do autor e não estão documentadas. O autor quer abrir o repositório numa máquina nova, prepará-la e começar a trabalhar em artigos, no site ou na marca sem redescobrir o que falta. Esta mudança vem antes de `processo-de-artigos`, que depende do Chromium e das ferramentas de PDF.

## What Changes

- Uma lista única dos pré-requisitos da máquina de trabalho (site, marca e agente), com o motivo de cada um e como instalar no Ubuntu.
- Um script de preparo que instala, numa máquina Ubuntu nova, tudo o que é possível instalar sem decisão do autor.
- Um comando `npm run ambiente` que confere cada pré-requisito e diz o que falta e como instalar, sem instalar nada.
- O `CONTRIBUTING.md` reorganizado por papel: rodar o site, regerar a marca e trabalhar com o agente. O `brand/README.md` passa a apontar para a lista única em vez de manter a sua.
- Ferramentas que o agente usa e que hoje não estão documentadas entram na lista, como `poppler-utils` (ver PDFs página a página) e `jq`.

## Capabilities

### New Capabilities

- `site/maquina-de-trabalho`: os pré-requisitos de uma máquina para trabalhar no repositório (site, marca e agente), o preparo de uma máquina nova e a verificação do ambiente.

### Modified Capabilities

- `site/licencas-e-documentacao`: o requisito "CONTRIBUTING com pré-requisitos e fluxo" passa a exigir a organização por papel e o caminho para preparar uma máquina nova.

## Impact

- Novos: um script de preparo em `tools/`, a verificação do ambiente em `tools/` com o script `ambiente` no `package.json`, e a documentação da máquina de trabalho.
- Alterados: `CONTRIBUTING.md`, `brand/README.md` (a seção de pré-requisitos aponta para a lista única) e `README.md` (só o link dos pré-requisitos, se mudar).
- Sem mudança no site publicado, no build ou no deploy.
