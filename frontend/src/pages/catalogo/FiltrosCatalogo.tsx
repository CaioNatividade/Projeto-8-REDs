import { useId } from 'react';
import { SeletorHabilidade } from '@/components/shared/SeletorHabilidade';
import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { useAnos } from '@/hooks/queries/bncc/useAnos';
import { useComponentes } from '@/hooks/queries/bncc/useComponentes';
import {
  ROTULO_MIDIA,
  TIPOS_MIDIA,
  type FiltrosRecurso,
} from '@/types/recurso';

interface Props {
  filtros: FiltrosRecurso;
  aoAlterar: (campo: keyof FiltrosRecurso, valor: string | undefined) => void;
  aoLimpar: () => void;
}

export function FiltrosCatalogo({ filtros, aoAlterar, aoLimpar }: Props) {
  const id = useId();
  const { data: componentes = [] } = useComponentes();
  const { data: anos = [] } = useAnos();

  const listas = [
    {
      campo: 'disciplina',
      rotulo: 'Disciplina',
      vazio: 'Todas',
      opcoes: componentes.map(({ nome }) => ({ valor: nome, texto: nome })),
    },
    {
      campo: 'ano',
      rotulo: 'Ano escolar',
      vazio: 'Todos',
      opcoes: anos.map(({ rotulo }) => ({ valor: rotulo, texto: rotulo })),
    },
    {
      campo: 'midia',
      rotulo: 'Tipo de mídia',
      vazio: 'Todos',
      opcoes: TIPOS_MIDIA.map((tipo) => ({
        valor: tipo,
        texto: ROTULO_MIDIA[tipo],
      })),
    },
  ] as const;

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor={`${id}-habilidade`}>Habilidade da BNCC</FieldLabel>
        <SeletorHabilidade
          id={`${id}-habilidade`}
          valor={filtros.habilidade}
          componente={filtros.disciplina}
          aoSelecionar={(codigo) => aoAlterar('habilidade', codigo)}
        />
      </Field>
      {listas.map(({ campo, rotulo, vazio, opcoes }) => (
        <Field key={campo}>
          <FieldLabel htmlFor={`${id}-${campo}`}>{rotulo}</FieldLabel>
          <NativeSelect
            id={`${id}-${campo}`}
            className="w-full"
            value={filtros[campo] ?? ''}
            onChange={(e) => aoAlterar(campo, e.target.value)}
          >
            <NativeSelectOption value="">{vazio}</NativeSelectOption>
            {opcoes.map(({ valor, texto }) => (
              <NativeSelectOption key={valor} value={valor}>
                {texto}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
      ))}
      <Button variant="outline" onClick={aoLimpar}>
        Limpar filtros
      </Button>
    </FieldGroup>
  );
}
