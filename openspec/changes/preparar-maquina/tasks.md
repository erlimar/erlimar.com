# Tarefas

## 1. Inventário e lista de requisitos

- [ ] 1.1 Levantar no repositório (`tools/`, `brand/`, `tests/`, `package.json`, workflow) e na máquina do autor cada ferramenta de sistema chamada, inclusive se algo depende de `ghostscript`, e conferir o método oficial de instalação da CLI do OpenSpec; registrar o resultado na descrição do commit. Verificação: toda ferramenta chamada por código do repositório aparece no inventário.
- [ ] 1.2 Criar o módulo de requisitos em `tools/` com nome, papéis, obrigatoriedade, detecção, versão mínima, motivo e instalação de cada item. Verificação: `npm run tipos` passa.

## 2. Verificação do ambiente

- [ ] 2.1 Criar `tools/ambiente.ts` e o script `npm run ambiente`, com o resumo por papel, o filtro `--papel` e a saída com erro só quando falta um item obrigatório do papel conferido. Verificação: testes de unidade com detecções simuladas cobrem ambiente completo, falta de item obrigatório e falta de item de outro papel (aviso).
- [ ] 2.2 Rodar `npm run ambiente` na máquina do autor. Verificação: aponta `poppler-utils` como faltando no papel agente e todo o resto como presente.

## 3. Preparo de máquina nova

- [ ] 3.1 Criar `tools/preparar-maquina.sh` (apt, nvm e Node do `.nvmrc`, `npm ci`, `npm run brand:setup`, Chromium com bibliotecas, verificação e passos manuais no final). Verificação: um teste de unidade confere que os pacotes apt do script batem com os do módulo de requisitos, e `bash -n` não acusa erro.
- [ ] 3.2 Rodar o script na máquina do autor, que já está preparada. Verificação: termina sem erro, instala só o que faltava (`poppler-utils`) e `npm run ambiente` passa.
- [ ] 3.3 Rodar o script num Ubuntu limpo (container `ubuntu` ou máquina virtual, com um clone do repositório). Verificação: ao final, `npm run build` e `npm run brand` funcionam e `npm run ambiente -- --papel site` e `--papel marca` passam.

## 4. Documentação

- [ ] 4.1 Escrever `docs/maquina.md` com a tabela por papel, o script de preparo, a verificação e os passos manuais (agente de IA e CLI do OpenSpec). Verificação: um teste de unidade confere que todo item do módulo de requisitos aparece no documento.
- [ ] 4.2 Reorganizar os pré-requisitos do `CONTRIBUTING.md` por papel, com o caminho "máquina nova: preparo e verificação", e corrigir a instalação do OpenSpec conforme a tarefa 1.1. Verificação: leitura do autor e `npm run verificar` sem links quebrados.
- [ ] 4.3 Trocar a tabela de pré-requisitos do `brand/README.md` por um link para `docs/maquina.md`, mantendo os comandos da marca, e ajustar o link de pré-requisitos do `README.md` se ele mudar. Verificação: nenhum pré-requisito fica descrito em dois lugares.

## 5. Integração

- [ ] 5.1 Rodar `npm run check` completo. Verificação: passa como antes da mudança.

## Workflow follow-up

- Arquivar a mudança depois da aprovação do autor e conferir as specs em `openspec/specs/site/`.
- Começar então a mudança `processo-de-artigos`, que depende do Chromium e do `poppler-utils`.
