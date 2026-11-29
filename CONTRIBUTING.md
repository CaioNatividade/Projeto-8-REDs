# Como contribuir

Este guia vale para código, documentos, pesquisa, diagramas, protótipos e sugestões. Comece pela [organização da equipe](docs/organizacao.md) e pelo [mapa dos arquivos](docs/README.md). Para configurar o repositório pela primeira vez, siga o [checklist do GitHub](docs/configuracao-github.md).

## 1. Combine a tarefa antes de editar

1. Procure uma issue existente para evitar trabalho duplicado. Se não existir, abra **Tarefa da equipe** ou **Sugestão ou dúvida**, conforme o caso.
2. Explique o resultado desejado e o motivo. Vincule a história, requisito ou decisão de origem.
3. Para uma tarefa assumida, registrem responsável, revisor, marco/sprint, estimativa e critério de conclusão. Se algo estiver indefinido, indiquem a pendência.
4. Mova para **Em andamento** quando começar. Se surgir um impedimento, registre o motivo, de quem depende e a próxima ação na issue.

Uma sugestão pode ser aberta sem implementação pronta. A equipe discute alternativas e registra a decisão na própria issue; só depois transforma o que foi aceito em tarefa de implementação.

## 2. Trabalhe em uma branch da tarefa

Usamos GitFlow com este caminho normal: **branch da tarefa → develop → release do marco → main**.

| Branch | Finalidade | Origem e destino |
| --- | --- | --- |
| `main` | Versões estáveis dos marcos | Recebe PR de release ou correção urgente |
| `develop` | Integração do trabalho revisado | Base e destino das branches de tarefa |
| `docs/N-descricao`, `feature/N-descricao`, `fix/N-descricao` | Uma tarefa identificada pela issue N | Saem de `develop` e retornam por PR |
| `release/marco-1` | Conferência e ajustes finais da entrega | Sai de `develop`, vai por PR para `main`; ajustes retornam também a `develop` |
| `hotfix/N-descricao` | Correção urgente de versão já entregue | Sai de `main`, retorna por PR a `main` e também a `develop` |

Troque `N` pelo número real da issue. Não use commits diretos nas branches compartilhadas no fluxo normal. A primeira publicação da estrutura é a exceção de inicialização: ela precisa criar o primeiro commit em `main` e a branch `develop`, conforme o [guia de configuração](docs/configuracao-github.md). Registre essa exceção e sua revisão posterior na issue de organização.

### Pelo computador

Após clonar o repositório publicado, confirme sua identidade com `git config user.name` e `git config user.email`. Use seu próprio nome e um e-mail associado à sua conta GitHub; pode ser o endereço privado fornecido pelo GitHub.

Exemplo para uma tarefa fictícia de número 12:

```sh
git switch develop
git pull --ff-only origin develop
git switch -c docs/12-organizar-documentacao
```

Edite e confira os arquivos, veja `git status` e `git diff`, adicione somente os arquivos da tarefa e faça um commit descritivo. Exemplo: `docs: explica como registrar evidências (refs #12)`. Publique a branch com `git push -u origin docs/12-organizar-documentacao` e abra o PR com destino a `develop`.

### Pelo navegador

Para uma mudança de texto, abra o arquivo no GitHub com a branch `develop` selecionada, use a opção de edição e escolha **criar uma nova branch e abrir um pull request** ao salvar. Confira que o destino é `develop`. Também é possível contribuir abrindo uma sugestão ou revisando um documento, sem instalar Git.

Se duas pessoas editarem a mesma parte, combinem a divisão na issue. Em conflito, conversem com quem fez a outra mudança, preservem as duas intenções e revisem o resultado antes de continuar.

## 3. Explique o resultado no pull request

Preencha o modelo de PR com:

- **O que mudou e por quê**, incluindo a decisão ou problema atendido.
- **Tarefa de origem**, com `Refs #N`.
- **Contribuições individuais**, dizendo o que cada participante realmente fez.
- **Como revisar**, com passos e links da versão exata do documento ou protótipo.
- **Verificações realizadas e limitações**, distinguindo o que foi conferido do que ainda depende de revisão.

Mova a tarefa para **Em revisão** e solicite revisão de outro integrante. PR ainda incompleto deve ficar como rascunho. Use `Refs #N` nos PRs para `develop`: o fechamento automático por palavras como `Closes` depende da branch padrão do GitHub. Após integrar e conferir as evidências, fechem a issue manualmente e atualizem o quadro.

## 4. Revise e conclua com evidências

O revisor usa a própria conta, confere os critérios de conclusão, verifica os links e registra feedback específico ou aprovação. O autor responde aos comentários e informa o que ajustou. Quem revisa também registra uma contribuição real; aprovação não deve ser atribuída a alguém que ainda não revisou.

Uma tarefa só fica **Concluída** quando:

- [ ] O resultado atende aos critérios da issue e explica sua finalidade.
- [ ] A autoria e as contribuições estão identificadas.
- [ ] Outro integrante revisou e os pedidos de ajuste foram resolvidos.
- [ ] O PR foi integrado, quando há alteração no repositório.
- [ ] A issue aponta para a evidência da versão revisada e registra o resultado da revisão.
- [ ] O quadro e o índice da entrega foram atualizados, quando aplicável.

Tarefas externas ao repositório, como wireframes, seguem os mesmos critérios de autoria e revisão. Registre na issue o link da versão, quem fez cada parte, quem revisou e o resultado. Atualize o índice do protótipo por PR quando houver mudança documental.

## Autoria, apoio de IA e revisão

Cada pessoa usa a própria conta. Em trabalho conjunto, descrevam a divisão no PR ou na issue. Usem `Co-authored-by` somente para quem de fato contribuiu e com identidade confirmada. Não compartilhem contas nem atribuam autoria ou revisão por conveniência.

Se houver apoio de IA, indiquem no PR ou registro da tarefa em que ela ajudou, o que a pessoa conferiu e o que continua pendente. Texto gerado ou arquivo preparado não comprova revisão humana. Cada participante responde pelo conteúdo que apresenta como sua contribuição.

## Arquivos e versões

Use nomes curtos e descritivos, em minúsculas e sem acentos nos novos caminhos, como `fluxo-submissao.png`. Preserve nomes exigidos para o envio oficial. Para os documentos de trabalho, prefira Markdown; para diagramas, mantenha também a fonte editável; para protótipos externos, guarde link e versão. Veja [onde colocar cada material](docs/README.md).

Originais do Moodle, caminhos pessoais, credenciais e arquivos temporários ficam fora do versionamento. PDFs e documentos produzidos pela equipe podem entrar nas pastas de entrega; confira tamanho, conteúdo e acesso antes do envio.
