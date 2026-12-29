import { useId, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { useAtualizarPerfil } from '@/hooks/mutations/usuario/useAtualizarPerfil';
import { mensagemDeErro } from '@/lib/erros';
import {
  PERFIS,
  ROTULO_PERFIL,
  type PerfilUsuario,
  type Usuario,
} from '@/types/usuario';

export function LinhaUsuario({ usuario }: { usuario: Usuario }) {
  const id = useId();
  const [escolhido, setEscolhido] = useState<PerfilUsuario>();
  const atualizar = useAtualizarPerfil();
  const perfil = escolhido ?? usuario.perfil;

  function salvar() {
    atualizar.mutate(
      { id: usuario.id, perfil },
      {
        // O perfil vai dentro do token, emitido só no login.
        onSuccess: () =>
          toast.success(`Perfil de ${usuario.nome} atualizado.`, {
            description: 'A mudança vale a partir do próximo login da pessoa.',
          }),
        onError: (erro) =>
          toast.error(
            mensagemDeErro(erro, 'Não foi possível alterar o perfil.'),
          ),
        onSettled: () => setEscolhido(undefined),
      },
    );
  }

  return (
    <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{usuario.nome}</p>
        <p className="truncate text-sm text-muted-foreground">
          {usuario.email}
        </p>
      </div>
      <div className="flex gap-2">
        <label htmlFor={id} className="sr-only">
          Perfil de {usuario.nome}
        </label>
        <NativeSelect
          id={id}
          className="flex-1 sm:w-52 sm:flex-none"
          value={perfil}
          disabled={atualizar.isPending}
          onChange={(e) => setEscolhido(e.target.value as PerfilUsuario)}
        >
          {PERFIS.map((opcao) => (
            <NativeSelectOption key={opcao} value={opcao}>
              {ROTULO_PERFIL[opcao]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <Button
          aria-label={`Salvar perfil de ${usuario.nome}`}
          onClick={salvar}
          disabled={perfil === usuario.perfil || atualizar.isPending}
        >
          Salvar
        </Button>
      </div>
    </li>
  );
}
