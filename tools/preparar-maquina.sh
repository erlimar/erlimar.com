#!/usr/bin/env bash
# Prepara uma máquina Ubuntu para trabalhar neste repositório: no site, na
# marca e com o agente de IA (mudança preparar-maquina). Pode ser rodado de
# novo: só instala o que falta.
#
#   bash tools/preparar-maquina.sh
#
# A lista dos pré-requisitos está em tools/ambiente/requisitos.ts e em
# docs/maquina.md. Os pacotes apt abaixo devem bater com os da lista (um
# teste de unidade confere).
set -euo pipefail

NVM_VERSAO="v0.40.3"
APT_PACOTES=(
  git
  curl
  python3
  librsvg2-bin
  imagemagick
  poppler-utils
  jq
)

cd "$(dirname "$0")/.."
RAIZ="$(pwd)"

passo() { printf '\n==> %s\n' "$*"; }

if ! command -v apt-get >/dev/null 2>&1; then
  echo "Este script só suporta Ubuntu (apt). Veja docs/maquina.md para instalar à mão." >&2
  exit 1
fi

cat <<EOF
Preparo da máquina de trabalho em $RAIZ

O script vai:
  1. instalar com apt (pede sudo): ${APT_PACOTES[*]}
  2. instalar o nvm $NVM_VERSAO, se faltar, e o Node do .nvmrc ($(cat .nvmrc))
  3. instalar as dependências do site (npm ci), se faltarem ou estiverem desatualizadas
  4. instalar as dependências da marca e o Chromium dela (npm run brand:setup)
  5. instalar o Chromium do Playwright do site e as bibliotecas de sistema dele (pede sudo)
  6. conferir o ambiente (npm run ambiente) e mostrar os passos manuais

Não instala o agente de IA nem a CLI do OpenSpec e não faz login em nada.
EOF

passo "1. Pacotes do sistema"
faltando=()
for p in "${APT_PACOTES[@]}"; do
  dpkg-query -W -f='${Status}' "$p" 2>/dev/null | grep -q "install ok installed" || faltando+=("$p")
done
if ((${#faltando[@]})); then
  echo "Faltam: ${faltando[*]}"
  sudo apt-get update
  sudo apt-get install -y "${faltando[@]}"
else
  echo "Todos já instalados."
fi

passo "2. nvm e Node"
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [[ ! -s "$NVM_DIR/nvm.sh" ]]; then
  curl -fsSL "https://raw.githubusercontent.com/nvm-sh/nvm/$NVM_VERSAO/install.sh" | bash
else
  echo "nvm já instalado em $NVM_DIR."
fi
# O nvm não funciona com set -e nem set -u: numa máquina ainda sem Node, só
# carregar o nvm.sh já devolve erro, e o set -e encerraria o script em
# silêncio. Por isso o trecho roda sem os dois, conferindo cada passo à mão.
set +eu
# shellcheck source=/dev/null
. "$NVM_DIR/nvm.sh" --no-use
if ! command -v nvm >/dev/null 2>&1; then
  echo "Não foi possível carregar o nvm de $NVM_DIR." >&2
  exit 1
fi
# Só instala se nenhuma versão já instalada atende ao .nvmrc.
if [[ "$(nvm version "$(cat .nvmrc)")" == "N/A" ]]; then
  nvm install || { echo "Falha ao instalar o Node do .nvmrc." >&2; exit 1; }
else
  echo "Node $(nvm version "$(cat .nvmrc)") já atende ao .nvmrc."
fi
nvm use >/dev/null || { echo "Falha ao ativar o Node do .nvmrc." >&2; exit 1; }
set -eu
echo "Node $(node --version), npm $(npm --version)"

passo "3. Dependências do site"
if npm ls --depth=0 >/dev/null 2>&1; then
  echo "Já instaladas e de acordo com o package-lock.json."
else
  npm ci
fi

passo "4. Dependências e Chromium da marca"
npm run brand:setup

passo "5. Chromium do site e bibliotecas de sistema"
npx playwright install --with-deps chromium
npx --prefix brand playwright install-deps chromium

passo "6. Verificação"
if npm run --silent ambiente; then
  echo
  echo "Ambiente completo."
else
  echo
  echo "Ainda falta algo (veja acima). O que este script não instala está nos passos manuais abaixo."
fi

cat <<'EOF'

Próximos passos (veja docs/maquina.md)
  1. Feche este terminal e abra outro: só um terminal novo encontra o Node
     instalado pelo nvm. Até lá, node e npm dão "command not found".
  2. Instale a CLI do OpenSpec pelo instalador standalone:
     https://openspec.dev/docs/installation
  3. Instale o agente de IA (Claude Code, ou outro compatível com as skills
     do OpenSpec) e faça login: https://code.claude.com/docs/en/setup
  4. No terminal novo, na pasta do repositório: npm run ambiente
  Se algo que este script instala aparecer como falta, rode o script de novo.
EOF
