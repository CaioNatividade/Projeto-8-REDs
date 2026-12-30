import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useSearchParams } from 'react-router';
import { CampoTexto } from '@/components/shared/CampoTexto';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { FieldGroup } from '@/components/ui/field';
import { useLogin } from '@/hooks/mutations/auth/useLogin';
import { mensagemDeErro } from '@/lib/erros';
import { loginSchema, type LoginDto } from '@/schemas/auth.schema';

export function EntrarPage() {
  const location = useLocation();
  const [parametros] = useSearchParams();
  const login = useLogin();
  const { register, handleSubmit, formState } = useForm<LoginDto>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', senha: '' },
  });
  const { errors } = formState;

  return (
    <>
      <title>Entrar · REDs</title>
      <h1 className="text-2xl font-semibold">Entrar</h1>
      <p className="mt-1 mb-6 text-muted-foreground">
        Acesse com o e-mail cadastrado na rede.
      </p>
      {parametros.get('sessao') === 'expirada' && !login.isError && (
        <Alert className="mb-6">
          <AlertDescription>
            A sua sessão expirou. Entre novamente.
          </AlertDescription>
        </Alert>
      )}
      {/* O redirecionamento após o login é feito por RotaVisitante. */}
      <form
        noValidate
        onSubmit={(e) => void handleSubmit((dados) => login.mutate(dados))(e)}
      >
        <FieldGroup>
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
            autoComplete="current-password"
            erro={errors.senha?.message}
            {...register('senha')}
          />
          {login.isError && (
            <Alert variant="destructive">
              <AlertDescription>
                {mensagemDeErro(login.error, 'Não foi possível entrar.')}
              </AlertDescription>
            </Alert>
          )}
          <Button type="submit" disabled={login.isPending}>
            {login.isPending ? 'Entrando…' : 'Entrar'}
          </Button>
        </FieldGroup>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Ainda não tem conta?{' '}
        <Link
          to="/cadastro"
          state={location.state}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Criar conta
        </Link>
      </p>
    </>
  );
}
