import type {
  AnoEscolar,
  AreaConhecimento,
  CampoExperiencia,
  ComponenteCurricular,
} from './bncc';
import type { Usuario } from './usuario';

export const TIPOS_MIDIA = ['VIDEO', 'JOGO', 'PDF', 'PODCAST'] as const;

export type TipoMidia = (typeof TIPOS_MIDIA)[number];

export const ROTULO_MIDIA: Record<TipoMidia, string> = {
  VIDEO: 'Vídeo',
  JOGO: 'Jogo',
  PDF: 'PDF',
  PODCAST: 'Podcast',
};

export type StatusCuradoria =
  | 'PENDENTE'
  | 'APROVADO'
  | 'AJUSTES_SOLICITADOS'
  | 'REJEITADO';

export const ROTULO_CURADORIA: Record<StatusCuradoria, string> = {
  PENDENTE: 'Em curadoria',
  APROVADO: 'Aprovado',
  AJUSTES_SOLICITADOS: 'Ajustes solicitados',
  REJEITADO: 'Rejeitado',
};

export type OrigemMaterial = 'ARQUIVO' | 'LINK';

export type StatusVerificacao =
  | 'PENDENTE'
  | 'LIBERADO'
  | 'REPROVADO'
  | 'NAO_APLICAVEL';

export const ROTULO_VERIFICACAO: Record<StatusVerificacao, string> = {
  PENDENTE: 'Verificação pendente',
  LIBERADO: 'Anexo liberado',
  REPROVADO: 'Anexo reprovado',
  NAO_APLICAVEL: 'Link externo',
};

export type TipoOcorrenciaModeracao = 'SPAM' | 'LINK_QUEBRADO' | 'ANEXO';

export const ROTULO_OCORRENCIA: Record<TipoOcorrenciaModeracao, string> = {
  SPAM: 'Spam',
  LINK_QUEBRADO: 'Link quebrado',
  ANEXO: 'Anexo',
};

export interface Licenca {
  id: string;
  codigo: string;
  nome: string;
  url: string;
}

export interface MaterialRecurso {
  origem: OrigemMaterial;
  urlExterna: string | null;
  chaveStorage?: string | null;
  tipoMime: string | null;
  tamanhoBytes: number | null;
  statusVerificacao: StatusVerificacao;
  verificadoEm?: string | null;
}

export interface HabilidadeDoRecurso {
  id: string;
  codigo: string;
  descricao: string;
  componente: Pick<ComponenteCurricular, 'nome'> | null;
  areaConhecimento?: Pick<AreaConhecimento, 'id' | 'nome'> | null;
  campoExperiencia?: Pick<CampoExperiencia, 'id' | 'sigla' | 'nome'> | null;
  anos: { ano: Pick<AnoEscolar, 'rotulo' | 'etapa'> }[];
}

export interface DecisaoCuradoria {
  id: string;
  resultado: StatusCuradoria;
  justificativa: string | null;
  registradaEm: string;
  curador: Pick<Usuario, 'id' | 'nome'>;
}

export interface OcorrenciaModeracao {
  id: string;
  tipo: TipoOcorrenciaModeracao;
  acao: string;
  detalhes: string;
  registradaEm: string;
  moderador: Pick<Usuario, 'id' | 'nome'>;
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

/** Visão completa devolvida para autor, curador, moderador e admin. */
export interface RecursoCompleto extends Recurso {
  statusCuradoria: StatusCuradoria;
  bloqueadoModeracao: boolean;
  atualizadoEm: string;
  decisoesCuradoria?: DecisaoCuradoria[];
  ocorrenciasModeracao?: OcorrenciaModeracao[];
}

export interface FiltrosRecurso {
  habilidade?: string;
  disciplina?: string;
  ano?: string;
  midia?: TipoMidia;
}

export interface CriarRecursoPayload {
  titulo: string;
  descricao: string;
  tipoMidia: TipoMidia;
  licencaId: string;
  origem: OrigemMaterial;
  urlExterna?: string;
  chaveStorage?: string;
  tipoMime?: string;
  tamanhoBytes?: number;
  habilidadeCodigos: string[];
}

export interface RegistrarDecisaoPayload {
  resultado: 'APROVADO' | 'AJUSTES_SOLICITADOS' | 'REJEITADO';
  justificativa?: string;
}

export interface RegistrarOcorrenciaPayload {
  tipo: TipoOcorrenciaModeracao;
  acao: string;
  detalhes: string;
  bloqueadoModeracao?: boolean;
}

export interface VerificarArquivoPayload {
  status: 'LIBERADO' | 'REPROVADO';
  detalhes?: string;
}

/** Rótulo curricular de exibição para EF (componente), EM (área) ou EI (campo). */
export function rotuloCurricular(habilidade: HabilidadeDoRecurso): string {
  return (
    habilidade.componente?.nome ??
    habilidade.areaConhecimento?.nome ??
    habilidade.campoExperiencia?.nome ??
    ''
  );
}
