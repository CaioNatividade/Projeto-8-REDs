import { Button } from '@/components/ui/button';

interface Props {
  mensagem: string;
  aoTentarNovamente: () => void;
}

export function EstadoErro({ mensagem, aoTentarNovamente }: Props) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-16">
      <p className="text-center">{mensagem}</p>
      <Button variant="outline" onClick={aoTentarNovamente}>
        Tentar novamente
      </Button>
    </div>
  );
}
