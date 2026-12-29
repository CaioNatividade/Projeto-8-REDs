import { SearchIcon, XIcon } from 'lucide-react';
import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group';
import {
  MINIMO_CARACTERES,
  useHabilidades,
} from '@/hooks/queries/bncc/useHabilidades';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/lib/utils';

interface Props {
  id: string;
  /** Código da habilidade selecionada. */
  valor?: string;
  aoSelecionar: (codigo: string | undefined) => void;
  /** Restringe as sugestões a uma disciplina. */
  componente?: string;
}

/** Clicar nas sugestões ou no "x" não tira o foco do campo. */
const manterFoco = (evento: MouseEvent) => evento.preventDefault();

export function SeletorHabilidade({
  id,
  valor,
  aoSelecionar,
  componente,
}: Props) {
  // `null` quando ninguém está digitando: o campo mostra a habilidade escolhida.
  const [texto, setTexto] = useState<string | null>(null);
  const [destaque, setDestaque] = useState(0);
  const digitado = texto?.trim() ?? '';
  const termo = useDebounce(digitado);
  const {
    data = [],
    isFetching,
    isError,
  } = useHabilidades({ termo, componente });

  const conteudo = texto ?? valor ?? '';
  const aberto = digitado !== '';
  const digitouPouco = digitado.length < MINIMO_CARACTERES;
  const buscando = isFetching || termo !== digitado;
  // Sem sugestões da busca anterior: o Enter escolheria uma delas.
  const habilidades = digitouPouco || buscando || isError ? [] : data;

  let aviso = '';
  if (digitouPouco) aviso = `Digite ao menos ${MINIMO_CARACTERES} caracteres.`;
  else if (buscando) aviso = 'Buscando…';
  else if (isError) aviso = 'Não foi possível buscar as habilidades.';
  else if (!habilidades.length) aviso = 'Nenhuma habilidade encontrada.';

  function digitar(novo: string) {
    setTexto(novo);
    setDestaque(0);
    if (!novo && valor) aoSelecionar(undefined);
  }

  function selecionar(codigo: string) {
    aoSelecionar(codigo);
    setTexto(null);
  }

  function destacar(indice: number) {
    const total = habilidades.length;
    if (!total) return;
    const novo = (indice + total) % total;
    setDestaque(novo);
    document
      .getElementById(`${id}-opcao-${novo}`)
      ?.scrollIntoView({ block: 'nearest' });
  }

  function aoTeclar(evento: KeyboardEvent) {
    if (!aberto) return;
    const acoes: Record<string, () => void> = {
      ArrowDown: () => destacar(destaque + 1),
      ArrowUp: () => destacar(destaque - 1),
      Enter: () => {
        const escolhida = habilidades[destaque];
        if (escolhida) selecionar(escolhida.codigo);
      },
      Escape: () => setTexto(null),
    };
    const acao = acoes[evento.key];
    if (!acao) return;
    evento.preventDefault();
    acao();
  }

  return (
    <div className="relative">
      <InputGroup className="h-10">
        <InputGroupAddon>
          <SearchIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          role="combobox"
          autoComplete="off"
          spellCheck={false}
          aria-autocomplete="list"
          aria-expanded={aberto}
          aria-controls={`${id}-lista`}
          aria-activedescendant={
            habilidades.length ? `${id}-opcao-${destaque}` : undefined
          }
          placeholder="Buscar código ou tema"
          value={conteudo}
          onChange={(e) => digitar(e.target.value)}
          onFocus={(e) => e.target.select()}
          onBlur={() => setTexto(null)}
          onKeyDown={aoTeclar}
        />
        {conteudo && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-sm"
              aria-label="Limpar habilidade"
              onMouseDown={manterFoco}
              onClick={() => digitar('')}
            >
              <XIcon aria-hidden />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <div
        role="presentation"
        hidden={!aberto}
        onMouseDown={manterFoco}
        className="absolute top-full left-0 z-10 mt-1 w-full rounded-lg bg-popover p-1 text-sm shadow-md ring-1 ring-foreground/10 md:w-80"
      >
        <p role="status" className="px-2 text-muted-foreground not-empty:py-2">
          {aviso}
        </p>
        <ul
          id={`${id}-lista`}
          role="listbox"
          aria-label="Habilidades encontradas"
          className="max-h-72 overflow-y-auto"
        >
          {habilidades.map(({ codigo, descricao }, indice) => (
            // O teclado é tratado no campo, que mantém o foco.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events
            <li
              key={codigo}
              id={`${id}-opcao-${indice}`}
              role="option"
              tabIndex={-1}
              aria-selected={indice === destaque}
              onMouseMove={() => setDestaque(indice)}
              onClick={() => selecionar(codigo)}
              className={cn(
                'cursor-pointer rounded-sm px-2 py-1.5',
                indice === destaque && 'bg-muted',
              )}
            >
              <span className="font-medium text-primary">{codigo}</span>
              <span className="line-clamp-2 text-muted-foreground">
                {descricao}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
