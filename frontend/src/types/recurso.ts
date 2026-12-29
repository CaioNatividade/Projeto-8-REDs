import type { AnoEscolar, ComponenteCurricular } from './bncc';
import type { Usuario } from './usuario';

export const TIPOS_MIDIA = ['VIDEO', 'JOGO', 'PDF', 'PODCAST'] as const;

export type TipoMidia = (typeof TIPOS_MIDIA)[number];

export const ROTULO_MIDIA: Record<TipoMidia, string> = {
  VIDEO: 'Vídeo',
  JOGO: 'Jogo',
  PDF: 'PDF',
  PODCAST: 'Podcast',
};

export interface Licenca {
  id: string;
  codigo: string;
  nome: string;
  url: string;
}

export interface MaterialRecurso {
  origem: 'ARQUIVO' | 'LINK';
  urlExterna: string | null;
  tipoMime: string | null;
  tamanhoBytes: number | null;
  statusVerificacao: 'PENDENTE' | 'LIBERADO' | 'REPROVADO' | 'NAO_APLICAVEL';
}

export interface HabilidadeDoRecurso {
  id: string;
  codigo: string;
  descricao: string;
  componente: Pick<ComponenteCurricular, 'nome'>;
  anos: { ano: Pick<AnoEscolar, 'rotulo' | 'etapa'> }[];
}

/** Item do catálogo público: a API só devolve recursos aprovados e liberados. */
export interface Recurso {
  id: string;
  titulo: string;
  descricao: string;
  tipoMidia: TipoMidia;
  criadoEm: string;
  autor: Pick<Usuario, 'id' | 'nome'>;
  licenca: Licenca;
  material: MaterialRecurso | null;
  habilidades: { habilidade: HabilidadeDoRecurso }[];
}

export interface FiltrosRecurso {
  habilidade?: string;
  disciplina?: string;
  ano?: string;
  midia?: TipoMidia;
}
