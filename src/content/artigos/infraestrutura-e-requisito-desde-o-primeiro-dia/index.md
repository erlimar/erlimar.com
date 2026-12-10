---
titulo: Infraestrutura é requisito desde o primeiro dia
resumo: Primeira parte da série "Como penso engenharia de software em 2026". Software que não sobrevive à produção não está pronto, e a infraestrutura precisa nascer junto com o código.
publicado: 2026-12-09
tema: infra-e-operacao
serie: { id: como-penso-engenharia-de-software-em-2026, parte: 1 }
---

Durante muito tempo, eu vi processo como o que atrapalha quem quer entregar. Formulário, aprovação, registro: tudo parecia existir para atrasar o trabalho de verdade. Até que participei de uma auditoria de ISO 27001, a norma de segurança da informação. Não aprendi nenhuma regra nova ali. Aprendi o porquê das que já existiam, e passei a valorizá-las.

Este é o primeiro artigo de uma série sobre como eu penso engenharia de software em 2026. Cada parte trata de um ponto que considero importante, e a última vai juntar tudo numa visão só. Começo pelo ponto que mais vejo ser deixado para depois: a infraestrutura.

## Pronto é quando sobrevive

Dá para escrever um software com as técnicas mais modernas, com testes, boa arquitetura e código limpo, e ainda assim vê-lo cair no primeiro teste da vida real. O código é só uma parte do que mantém um sistema vivo ao longo do tempo. A outra parte é onde ele roda, como é protegido, como guarda os dados e como volta quando algo dá errado.

Por isso, para mim, a infraestrutura faz parte do desenvolvimento. Ela não é algo que outra equipe faz depois da implantação. Software que não sobrevive à produção não está pronto.

## Os testes da vida real

Algumas perguntas que todo sistema vai ter de responder, mais cedo ou mais tarde:

- **E se alguém tentar invadir?** Tentativas de ataque não são exceção; são rotina para qualquer serviço exposto na internet. Firewall, monitoramento e alertas são o que separa uma tentativa de um incidente. E isso é infraestrutura.
- **E se os dados crescerem muito?** Um backup que leva uma noite com alguns gigabytes pode levar dias com alguns terabytes. Replicação, backups incrementais e clusters de banco de dados deixam de ser luxo. Também é infraestrutura.
- **Por que tanta complicação para acessar um servidor?** Servidores em rede privada, sem acesso público, acessados só por VPN ou outro meio controlado, parecem burocracia até o dia em que uma porta esquecida aberta vira a porta de entrada de um ataque. Cada acesso restrito é uma porta a menos.
- **E se tudo sair do ar?** Esta é a pergunta que quase ninguém faz.

## E se tudo sair do ar?

Imagine um sistema com terabytes de dados e centenas de serviços que simplesmente para. Não um serviço, todos. Quem decide o que volta primeiro? Onde está o backup mais recente, e alguém já tentou restaurá-lo? Quanto tempo a operação aguenta parada?

Dois números ajudam a transformar essa conversa em algo concreto:

- **RPO**, o ponto de recuperação: quanto de dado é aceitável perder. Se o último backup é de ontem à noite, tudo o que aconteceu hoje está em risco.
- **RTO**, o tempo de recuperação: em quanto tempo o sistema precisa voltar.

Com esses dois números definidos, dá para planejar. Sem eles, o plano é torcer.

E o plano precisa ser testado. Um roteiro de retomada que nunca foi executado é só uma esperança. Backup que nunca foi restaurado não é backup. Foi isso que a auditoria me mostrou com mais clareza: não basta ter o plano, é preciso ter rotinas que o testem de tempos em tempos, e registros que provem que o teste aconteceu.

## O que se faz na mão não existe

Existe um hábito muito comum em quem desenvolve: conectar no banco de produção e rodar um SQL na mão para resolver um problema. Funciona. O problema é resolvido, e ninguém mais lembra o que foi feito.

O que eu passei a defender é o contrário:

- **Toda ação recorrente vira script.** Revisado, versionado e executado sempre do mesmo jeito.
- **Toda ação rara vira runbook.** Um passo a passo escrito, que qualquer pessoa da equipe consegue seguir, inclusive às três da manhã.

O que se faz na mão não existe. Não existe para o próximo da equipe, não existe para você daqui a seis meses e não existe para o auditor. O runbook e o script transformam uma ação em memória. E o melhor efeito vem de graça: a documentação deixa de ser uma tarefa a mais e passa a sair do próprio jeito de trabalhar. Quando chega a hora de se adequar a um processo formal, metade do caminho já está andado.

Um runbook não precisa ser longo. Este é um exemplo de como eu escreveria o de restauração de backup:

```markdown
# Runbook: restaurar o banco a partir do backup

Quando usar: perda ou corrupção de dados no banco principal.
Responsável: quem estiver de plantão. Avisar a liderança no início.

1. Registrar no canal de incidentes: horário, sintoma e quem conduz.
2. Parar a escrita: colocar a aplicação em modo de manutenção.
3. Escolher o backup: o mais recente anterior ao problema.
   Anotar o horário dele (isso define quanto dado será perdido).
4. Restaurar num servidor separado, nunca por cima do original:
   ./scripts/restaurar-backup.sh --backup <arquivo> --destino <servidor>
5. Validar: rodar ./scripts/conferir-dados.sh no banco restaurado.
6. Apontar a aplicação para o banco restaurado e sair da manutenção.
7. Registrar o fim: horário, backup usado, dados perdidos e o que
   deve mudar para não acontecer de novo.

Último teste deste runbook: <data>, por <pessoa>.
```

Repare na última linha. Ela é o que diferencia um documento esquecido de um procedimento vivo.

## O que entra no primeiro dia

Não dá para fazer tudo isso no começo de um projeto, e nem é preciso. O que é preciso é não fechar portas. Eu penso em três momentos:

| Momento | O que entra |
|---|---|
| Primeiro dia | O mínimo que não fecha portas (a lista logo abaixo) |
| Quando crescer | Replicação, backups incrementais, clusters, rede privada com acesso controlado, alertas mais finos |
| Quando for auditado | Plano de continuidade testado periodicamente, trilha de auditoria, processos formais |

O primeiro dia, na prática:

- decisões registradas, com o motivo de cada uma;
- requisitos de operação escritos junto com os funcionais;
- backup e restauração funcionando antes do primeiro cadastro;
- migrations no banco desde a primeira tabela;
- scripts que criam dados de teste para desenvolver localmente;
- logs e um painel de monitoramento desde o primeiro deploy;
- nenhuma alteração em produção feita na mão.

O primeiro dia é barato. Uma rotina de backup, um diretório de migrations e um script de dados de teste custam horas, não semanas. Quem começa assim consegue subir os outros degraus quando precisar. Quem não começa costuma descobrir, no pior momento, que precisa reescrever a base inteira.

## A IA mudou o custo

Até pouco tempo, o argumento contra tudo isso era o tempo. Escrever runbook, script de restauração, migrations e painéis no começo de um projeto parecia luxo. Com IA, deixou de ser. A IA escreve o primeiro rascunho do runbook com você, gera o script de dados de teste e monta o painel. O que antes custava dias custa uma tarde. Este site, por exemplo, nasceu com licenças definidas, verificações que bloqueiam a publicação e o passo a passo do domínio documentado, coisas que eu nunca teria feito num site pessoal alguns anos atrás.

Mas tem um outro lado, e ele é ainda mais importante. Em 2026, a IA também opera. Deixar um agente conectar no banco de produção e rodar SQL na mão é o mesmo erro de sempre, só que mais rápido. Uma IA que executa scripts revisados, seguindo runbooks, é segura e deixa rastro. Uma IA que improvisa em produção multiplica o problema. A disciplina que torna a operação segura para pessoas é a mesma que a torna segura para a IA.

## O que a gente costuma ignorar

Antes de fechar, vale olhar a lista do que quase sempre fica de fora durante o desenvolvimento, porque "não é código":

- planos de continuidade, e principalmente o teste deles;
- monitoramento, alertas e quem é avisado quando algo dá errado;
- gestão de acessos: quem pode entrar onde, e por quê;
- onde ficam as senhas e as chaves, e quem consegue vê-las;
- por quanto tempo os dados são guardados e como são descartados;
- registro de incidentes e do que se aprendeu com cada um;
- normas como a ISO 27001 e os processos que elas pedem;
- as licenças das bibliotecas que o projeto usa.

Nada disso aparece numa demonstração. Tudo isso aparece no dia em que o sistema é posto à prova.

## As próximas partes

Esta foi a primeira parte. A ordem das próximas ainda está aberta, mas alguns assuntos já estão na fila: a arquitetura base, que é o que um projeto precisa ter de pé antes da primeira funcionalidade; as rotinas que verificam se ele continua de pé, inclusive as licenças das bibliotecas; e o design system. A série termina com um artigo que junta tudo numa resposta só: como eu penso engenharia de software em 2026.
