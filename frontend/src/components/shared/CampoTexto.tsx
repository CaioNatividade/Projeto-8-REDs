import type { ComponentProps } from 'react';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

interface Props extends ComponentProps<typeof Input> {
  id: string;
  rotulo: string;
  erro?: string;
  dica?: string;
}

/** Campo com rótulo e dica, trocada pelo erro quando houver; recebe direto o `register` do formulário. */
export function CampoTexto({ id, rotulo, erro, dica, ...props }: Props) {
  const idErro = `${id}-erro`;
  const idDica = `${id}-dica`;
  const idDescricao = erro ? idErro : dica && idDica;

  return (
    <Field data-invalid={Boolean(erro)}>
      <FieldLabel htmlFor={id}>{rotulo}</FieldLabel>
      <Input
        id={id}
        aria-invalid={Boolean(erro)}
        aria-describedby={idDescricao}
        {...props}
      />
      {dica && !erro && <FieldDescription id={idDica}>{dica}</FieldDescription>}
      {erro && <FieldError id={idErro}>{erro}</FieldError>}
    </Field>
  );
}
