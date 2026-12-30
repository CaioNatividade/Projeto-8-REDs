import { BadgeCheckIcon, ExternalLinkIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ROTULO_MIDIA,
  rotuloCurricular,
  type Recurso,
} from '@/types/recurso';

const semRepetir = (valores: string[]) =>
  [...new Set(valores.filter(Boolean))].join(', ');

export function CardRecurso({ recurso }: { recurso: Recurso }) {
  const { id, titulo, descricao, tipoMidia, autor, licenca, material } =
    recurso;
  const habilidades = recurso.habilidades.map(({ habilidade }) => habilidade);
  const resumo = [
    semRepetir(
      habilidades.flatMap(({ anos }) => anos.map(({ ano }) => ano.rotulo)),
    ),
    semRepetir(habilidades.map(rotuloCurricular)),
    ROTULO_MIDIA[tipoMidia],
  ].filter(Boolean);
  // O endereço vem de quem enviou o recurso: só abre links da web.
  const link = material?.urlExterna?.match(/^https?:\/\//i)
    ? material.urlExterna
    : undefined;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>
          <h2>
            <Link
              to={`/recursos/${id}`}
              className="hover:text-primary hover:underline underline-offset-4"
            >
              {titulo}
            </Link>
          </h2>
        </CardTitle>
        <CardDescription>
          <p>{resumo.join(' · ')}</p>
          <p>por {autor.nome}</p>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="line-clamp-3">{descricao}</p>
        <ul aria-label="Habilidades da BNCC" className="flex flex-wrap gap-1.5">
          {habilidades.map(({ codigo, descricao: texto }) => (
            <li key={codigo}>
              <Badge variant="secondary" title={texto}>
                {codigo}
              </Badge>
            </li>
          ))}
        </ul>
        {/* Todo item do catálogo público foi aprovado, e a aprovação dá o selo. */}
        <p className="flex items-center gap-1.5 text-sm font-medium text-green-800">
          <BadgeCheckIcon className="size-4" aria-hidden />
          Selo de Qualidade Municipal
        </p>
        <p className="text-sm">
          Licença:{' '}
          <a
            href={licenca.url}
            target="_blank"
            rel="noreferrer"
            title={licenca.nome}
            className="text-primary underline underline-offset-4"
          >
            {licenca.codigo}
          </a>
        </p>
      </CardContent>
      <CardFooter>
        {link ? (
          <Button asChild className="w-full">
            <a href={link} target="_blank" rel="noreferrer">
              Acessar recurso
              <span className="sr-only">: {titulo} (abre em nova aba)</span>
              <ExternalLinkIcon aria-hidden />
            </a>
          </Button>
        ) : (
          <p className="text-sm text-muted-foreground">
            Arquivo ainda não disponível para download.
          </p>
        )}
      </CardFooter>
    </Card>
  );
}
