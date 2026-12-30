import { EstadoErro } from '@/components/shared/EstadoErro';

export function ErroPage() {
  return (
    <main className="px-4">
      <EstadoErro
        mensagem="Algo deu errado ao abrir esta página."
        aoTentarNovamente={() => window.location.reload()}
      />
    </main>
  );
}
