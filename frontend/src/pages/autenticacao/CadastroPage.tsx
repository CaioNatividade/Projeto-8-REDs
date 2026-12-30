import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useLocation } from 'react-router';
import { CampoTexto } from '@/components/shared/CampoTexto';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { FieldGroup } from '@/components/ui/field';
import { useCadastro } from '@/hooks/mutations/auth/useCadastro';
import { mensagemDeErro } from '@/lib/erros';
import { cadastroSchema, type CadastroDto } from '@/schemas/auth.schema';

export function CadastroPage() {
  const location = useLocation();
  const cadastro = useCadastro();
  const { register, handleSubmit, formState } = useForm<CadastroDto>({
    resolver: zodResolver(cadastroSchema),
    defaultValues: { nome: '', email: '', senha: '' },
  });
  const { errors } = formState;

  return (
    <>
      <title>Criar conta · REDs</title>
      <h1 className="text-2xl font-semibold">Criar conta</h1>
      <p className="mt-1 mb-6 text-muted-foreground">
        A conta é criada com o perfil Docente.
      </p>
      {/* O redirecionamento após o cadastro é feito por RotaVisitante. */}
      <form
        noValidate
        onSubmit={(e) =>
          void handleSubmit((dados) => cadastro.mutate(dados))(e)
        }
      >
        <FieldGroup>
          <CampoTexto
            id="nome"
            rotulo="Nome completo"
            autoComplete="name"
            erro={errors.nome?.message}
            {...register('nome')}
          />
          <CampoTexto
            id="email"
            type="email"
            rotulo="E-mail"
            autoComplete="email"
            erro={errors.email?.message}
            {...register('email')}
          />
          <CampoTexto
            id="senha"
            type="password"
            rotulo="Senha"
            autoComplete="new-password"
            dica="Mínimo de 8 caracteres."
            erro={errors.senha?.message}
            {...register('senha')}
          />
          {cadastro.isError && (
            <Alert variant="destructive">
              <AlertDescription>
                {mensagemDeErro(
                  cadastro.error,
                  'Não foi possível criar a conta.',
                )}
              </AlertDescription>
            </Alert>
          )}
          <Button type="submit" disabled={cadastro.isPending}>
            {cadastro.isPending ? 'Criando conta…' : 'Criar conta'}
          </Button>
        </FieldGroup>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Já tem conta?{' '}
        <Link
          to="/entrar"
          state={location.state}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Entrar
        </Link>
      </p>
    </>
  );
}
