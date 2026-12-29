# Mapa da documentação

O [README principal](../README.md) é a porta de entrada. Este índice explica onde guardar o trabalho sem misturar documentos de planejamento, arquivos de referência e versões de entrega.

## Onde colocar cada coisa

| Material | Destino | Regra |
| --- | --- | --- |
| Tarefas, responsáveis e impedimentos | Issues e quadro do GitHub, ligados pela [organização](organizacao.md) | Cada tarefa tem critério de conclusão e evidência |
| Regras de contribuição | [CONTRIBUTING](../CONTRIBUTING.md) | Atualizar por PR quando o fluxo mudar |
| Referências e exigências acadêmicas | [Referências](referencias.md) | Registrar fonte e data de conferência |
| Decisões tecnológicas e diagramas | [arquitetura/](arquitetura/README.md) | Manter justificativa, fonte editável e issue de origem |
| Documentação e coleção da API (Postman/Bruno) | [api/](api/README.md) | Manter coleção alinhada às rotas implementadas e ao Swagger |
| Wireframes e links do protótipo | [prototipo/](prototipo/README.md) | Identificar versão, autor e revisão |
| Registros de resultados e verificações | [evidencias/](evidencias/README.md) | Apontar para PR/artefato e explicar o que comprova |
| Decisões de reunião e encaminhamentos | [reunioes/](reunioes/README.md) | Registrar participantes reais e responsáveis pelas ações |
| Relatórios e versões de cada marco | [entregas/](entregas/README.md) | Separar preparação, versão aprovada e envio |
| Modelos para novos registros | [modelos/](modelos/README.md) | Copiar o modelo; não preencher o original |
| Comunicação com o orientador | [Atualização para o professor](atualizacao-professor.md) | Conferir progresso e acesso antes de enviar |
| Configuração do espaço compartilhado | [Configuração do GitHub](configuracao-github.md) | Marcar somente ações efetivamente realizadas |

Os originais do Moodle ficam fora do repositório. O contexto de caminhos deste computador é local e ignorado pelo Git.

## Como criar um documento de trabalho

1. Abra ou localize a issue correspondente.
2. Escolha a pasta acima e copie um [modelo](modelos/README.md), se houver.
3. Informe status, autoria, issue de origem e revisão. Use **A definir** ou **Pendente** quando faltar informação.
4. Inclua o arquivo no índice da pasta e abra um PR seguindo o [guia de contribuição](../CONTRIBUTING.md).

O Git mantém as versões dos textos. Evite nomes como `final-final-agora-vai`. Para um documento binário de entrega, use versão explícita, por exemplo `relatorio-marco-1-v1.pdf`, e registre no índice qual arquivo foi efetivamente enviado. Esse nome é apenas uma convenção proposta; uma exigência da disciplina prevalece.

Para arquivos grandes ou artefatos externos, registre um link compartilhado com versão e teste de acesso. Não crie uma pasta de código vazia nem instruções de execução antes da escolha da stack.
