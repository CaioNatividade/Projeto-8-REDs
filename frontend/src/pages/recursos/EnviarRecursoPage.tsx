import { XIcon } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { SeletorHabilidade } from '@/components/shared/SeletorHabilidade';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import { useCriarRecurso } from '@/hooks/mutations/recurso/useCriarRecurso';
import { useLicencas } from '@/hooks/queries/licenca/useLicencas';
import { mensagemDeErro } from '@/lib/erros';
import {
  ROTULO_MIDIA,
  TIPOS_MIDIA,
  type OrigemMaterial,
  type TipoMidia,
} from '@/types/recurso';

export function EnviarRecursoPage() {
  const id = useId();
  const navigate = useNavigate();
  const { data: licencas = [] } = useLicencas();
  const criar = useCriarRecurso();

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tipoMidia, setTipoMidia] = useState<TipoMidia>('PDF');
  const [licencaId, setLicencaId] = useState('');
  const [origem, setOrigem] = useState<OrigemMaterial>('LINK');
  const [urlExterna, setUrlExterna] = useState('');
  const [chaveStorage, setChaveStorage] = useState('');
  const [codigos, setCodigos] = useState<string[]>([]);
  const [erroLocal, setErroLocal] = useState('');

  const licencaSelecionada = licencaId || licencas[0]?.id || '';

  function adicionarCodigo(codigo?: string) {
    if (!codigo) return;
    if (!codigos.includes(codigo)) {
      setCodigos((atual) => [...atual, codigo]);
    }
  }

  function removerCodigo(codigo: string) {
    setCodigos((atual) => atual.filter((c) => c !== codigo));
  }

  function aoEnviar(evento: FormEvent) {
    evento.preventDefault();
    setErroLocal('');

    if (!licencaSelecionada) {
      setErroLocal('Selecione uma licença Creative Commons.');
      return;
    }
    if (codigos.length === 0) {
      setErroLocal('Adicione pelo menos uma habilidade da BNCC.');
      return;
    }
    if (origem === 'LINK' && !urlExterna.trim()) {
      setErroLocal('Informe o link externo do recurso.');
      return;
    }
    if (origem === 'ARQUIVO' && !chaveStorage.trim()) {
      setErroLocal('Informe a chave do arquivo no armazenamento.');
      return;
    }

    criar.mutate(
      {
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        tipoMidia,
        licencaId: licencaSelecionada,
        origem,
        ...(origem === 'LINK'
          ? { urlExterna: urlExterna.trim() }
          : { chaveStorage: chaveStorage.trim() }),
        habilidadeCodigos: codigos,
      },
      {
        onSuccess: (recurso) => {
          toast.success('Recurso enviado para curadoria!');
          void navigate(`/recursos/${recurso.id}`);
        },
        onError: (erro) => {
          setErroLocal(
            mensagemDeErro(erro, 'Não foi possível enviar o recurso.'),
          );
        },
      },
    );
  }

  return (
    <>
      <title>Enviar RED · REDs</title>
      <h1 className="text-2xl font-semibold">Enviar recurso</h1>
      <p className="mt-1 mb-6 text-muted-foreground">
        Todo recurso enviado passa por curadoria pedagógica antes de aparecer no
        catálogo público.
      </p>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg">Dados do RED (US02)</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={aoEnviar} className="space-y-4">
            {erroLocal && (
              <Alert variant="destructive">
                <AlertDescription>{erroLocal}</AlertDescription>
              </Alert>
            )}

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor={`${id}-titulo`}>Título</FieldLabel>
                <Input
                  id={`${id}-titulo`}
                  required
                  minLength={3}
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ex.: Jogo de cartas sobre frações"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor={`${id}-descricao`}>Descrição</FieldLabel>
                <Textarea
                  id={`${id}-descricao`}
                  required
                  minLength={10}
                  rows={4}
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Descreva como aplicar o recurso em sala de aula."
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor={`${id}-midia`}>Tipo de mídia</FieldLabel>
                  <NativeSelect
                    id={`${id}-midia`}
                    className="w-full"
                    value={tipoMidia}
                    onChange={(e) => setTipoMidia(e.target.value as TipoMidia)}
                  >
                    {TIPOS_MIDIA.map((tipo) => (
                      <NativeSelectOption key={tipo} value={tipo}>
                        {ROTULO_MIDIA[tipo]}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>

                <Field>
                  <FieldLabel htmlFor={`${id}-licenca`}>
                    Licença Creative Commons
                  </FieldLabel>
                  <NativeSelect
                    id={`${id}-licenca`}
                    className="w-full"
                    value={licencaSelecionada}
                    onChange={(e) => setLicencaId(e.target.value)}
                  >
                    {licencas.map((licenca) => (
                      <NativeSelectOption key={licenca.id} value={licenca.id}>
                        {licenca.codigo} — {licenca.nome}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor={`${id}-origem`}>
                  Origem do material
                </FieldLabel>
                <NativeSelect
                  id={`${id}-origem`}
                  className="w-full"
                  value={origem}
                  onChange={(e) => setOrigem(e.target.value as OrigemMaterial)}
                >
                  <NativeSelectOption value="LINK">
                    Link externo (URL)
                  </NativeSelectOption>
                  <NativeSelectOption value="ARQUIVO">
                    Arquivo (referência de storage)
                  </NativeSelectOption>
                </NativeSelect>
              </Field>

              {origem === 'LINK' ? (
                <Field>
                  <FieldLabel htmlFor={`${id}-url`}>URL externa</FieldLabel>
                  <Input
                    id={`${id}-url`}
                    type="url"
                    required
                    value={urlExterna}
                    onChange={(e) => setUrlExterna(e.target.value)}
                    placeholder="https://exemplo.edu.br/meu-recurso"
                  />
                </Field>
              ) : (
                <Field>
                  <FieldLabel htmlFor={`${id}-chave`}>
                    Chave do arquivo no storage
                  </FieldLabel>
                  <Input
                    id={`${id}-chave`}
                    required
                    value={chaveStorage}
                    onChange={(e) => setChaveStorage(e.target.value)}
                    placeholder="reds/2026/atividade-fracoes.pdf"
                  />
                  <p className="text-xs text-muted-foreground">
                    Arquivos entram com verificação pendente até liberação pela
                    moderação.
                  </p>
                </Field>
              )}

              <Field>
                <FieldLabel htmlFor={`${id}-bncc`}>
                  Habilidades da BNCC (mín. 1)
                </FieldLabel>
                <SeletorHabilidade
                  id={`${id}-bncc`}
                  aoSelecionar={adicionarCodigo}
                />
                {codigos.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {codigos.map((codigo) => (
                      <li key={codigo}>
                        <Badge variant="secondary" className="gap-1 pr-1">
                          {codigo}
                          <button
                            type="button"
                            aria-label={`Remover ${codigo}`}
                            onClick={() => removerCodigo(codigo)}
                            className="rounded-full p-0.5 hover:bg-muted"
                          >
                            <XIcon className="size-3" aria-hidden />
                          </button>
                        </Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </Field>
            </FieldGroup>

            <Button type="submit" disabled={criar.isPending}>
              {criar.isPending ? 'Enviando…' : 'Enviar para curadoria'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
