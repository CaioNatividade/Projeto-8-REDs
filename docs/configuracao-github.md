# Configuração do GitHub

**Situação em 01/12/2026:** [repositório privado publicado](https://github.com/CaioNatividade/Projeto-8-REDs) na conta `@CaioNatividade`, com `main`, `develop`, milestone Marco 1, [Quadro Kanban (Project #1)](https://github.com/users/CaioNatividade/projects/1) e 20 issues abertas (`#1`, `#2`, `#4`–`#21`). `@CaioNatividade`, `@afaerla` e `@pedro-olavo` já estão ativos no repositório; `@isa-csilva` está com convite enviado (pendente de aceite). Acesso do orientador, permissões do quadro, regras de proteção e revisão humana continuam pendentes.

## Publicação inicial

- [x] Criar CaioNatividade/Projeto-8-REDs na conta conectada, após autorização de Caio, como privado inicialmente. A equipe pode discutir outra visibilidade depois.
- [ ] Confirmar as contas dos quatro integrantes e a forma de acesso de Alexandre.
- [x] Criar o repositório remoto vazio, sem gerar outro README ou licença na criação.
- [x] Conferir os arquivos locais e os ignorados antes do primeiro commit. Os originais do Moodle e o contexto pessoal não devem entrar.
- [x] Conferir a identidade Git de quem fará a publicação, criar o commit inicial em `main` e enviá-lo ao remoto.
- [x] Criar `develop` a partir desse commit e publicá-la.
- [ ] Dar acesso de escrita aos integrantes; combinar o acesso necessário ao orientador.
- [x] Abrir a [issue #1](https://github.com/CaioNatividade/Projeto-8-REDs/issues/1) para acompanhar a publicação e a revisão posterior.
- [x] Atualizar os links e a situação no [README](../README.md) e na [organização](organizacao.md).

Para conectar o remoto, use `git remote add origin URL_DO_REPOSITORIO`, substituindo o marcador pela URL real. Adicione explicitamente os arquivos conferidos ao commit. Depois do commit inicial em `main`, a sequência é `git push -u origin main`, `git switch -c develop` e `git push -u origin develop`.

A revisão posterior é necessária porque o primeiro commit ainda não tem uma branch base para o fluxo normal de PR. Não apresentem essa publicação como um PR aprovado. A partir dela, sigam o [fluxo de contribuição](../CONTRIBUTING.md).

## Regras de branches e revisão

- [x] Manter `main` como branch padrão e destino das versões estáveis.
- [ ] Configurar regras para `main` e `develop`: exigir PR, pelo menos uma aprovação de outro integrante e resolução das conversas.
- [ ] Quando disponível, invalidar aprovações após novos commits que alterem o conteúdo revisado.
- [ ] Impedir exclusão e envio forçado nas branches compartilhadas.
- [ ] Verificar se o plano e a visibilidade do repositório permitem aplicar essas regras. Se não permitirem, registrar a limitação na issue e seguir a revisão por acordo da equipe.
- [ ] Testar o fluxo com uma mudança real por PR para `develop` e revisão de um colega.
- [ ] Combinar a política de licença do trabalho da equipe antes de autorizar sua reutilização. As licenças dos REDs são um assunto distinto da licença do código do portal.

Não exijam uma verificação automática que ainda não existe. Quando a stack for definida, a equipe poderá acrescentar os checks apropriados.

## Issues, quadro e milestone

- [ ] Habilitar Issues e conferir os modelos de tarefa e sugestão.
- [x] Criar o milestone [Marco 1](https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1), com prazo de **02/12/2026 às 18h55, horário de Brasília**, registrado também na descrição.
- [x] Criar o GitHub Project e vinculá-lo ao repositório ([Project #1](https://github.com/users/CaioNatividade/projects/1)).
- [ ] Dar à equipe permissão de edição no quadro e testar a visualização por Alexandre.
- [x] Criar o campo Status: Backlog, A fazer, Em andamento, Em revisão e Concluído.
- [x] Usar Assignees e Milestone das issues; acrescentar Revisor (texto com @conta), Sprint (iteração ou texto), Story Points (número) e Prazo (data).
- [ ] Criar as três visões descritas na [organização](organizacao.md).
- [x] Publicar as tarefas iniciais daquela página, vinculá-las ao milestone e adicioná-las ao quadro.
- [ ] Combinar quem atualiza os campos. Automatizações devem respeitar que uma issue pode ser integrada em `develop` e só depois chegar a `main`.

Etiquetas opcionais: `organizacao`, `documentacao`, `backlog`, `arquitetura`, `prototipo` e `bloqueio`. Criem-nas antes de aplicar; os modelos não pressupõem etiquetas existentes.

## Acesso e encerramento da configuração

- [ ] Abrir repositório, quadro e artefatos externos com as permissões do orientador; em conteúdo público, conferir também sem sessão iniciada.
- [ ] Registrar na issue o que foi configurado, por quem, como foi conferido e quais limitações restam.
- [ ] Solicitar revisão de outro integrante e atualizar o checklist apenas com ações confirmadas.

O quadro pode ter permissões distintas das do repositório. Testem os dois, assim como o protótipo e os documentos externos.
