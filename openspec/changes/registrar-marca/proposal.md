# Proposta: registrar a marca

## Why

A identidade visual foi aprovada e liberada para uso no site na mudança `criar-identidade-visual`. Falta protegê-la. Antes de pedir o registro no INPI é preciso confirmar, na base do próprio INPI, que não há marca parecida já registrada. A busca na web já foi feita e está em `brand/anterioridade.md`. Esta mudança fica para o final da construção do site, porque o registro não é necessário para construí-lo.

## What Changes

- Consultar a base do INPI com os termos e as classes do roteiro de `brand/anterioridade.md` (nominativa ERLIMAR, JOÃO DE BARRO; classes 42, 41, 35, 25 e 16; figurativa Viena 3.7 combinada com 27.5) e completar a tabela de resultados.
- Analisar cada marca parecida encontrada e registrar a conclusão.
- Decidir, com base no resultado, se a marca segue para o pedido de registro ou precisa de ajuste.
- Preparar o pedido de registro (classes, especificação e arquivos da marca a partir de `brand/dist/`).

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `marca/logotipo`: volta a exigir a busca de anterioridade, agora como condição para o pedido de registro da marca, e não para o uso no site.

## Impact

- `brand/anterioridade.md`: tabela do INPI preenchida e conclusão final.
- Nenhuma mudança no gerador nem nos arquivos de `brand/dist/`, a não ser que a busca encontre um conflito que exija ajuste no desenho.
