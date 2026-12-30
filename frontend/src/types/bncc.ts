export interface ComponenteCurricular {
  id: string;
  nome: string;
}

export interface AreaConhecimento {
  id: string;
  nome: string;
}

export interface CampoExperiencia {
  id: string;
  sigla: string;
  nome: string;
}

export interface AnoEscolar {
  id: string;
  etapa: string;
  rotulo: string;
}

export interface HabilidadeBncc {
  id: string;
  codigo: string;
  descricao: string;
  componente: ComponenteCurricular | null;
  areaConhecimento?: AreaConhecimento | null;
  campoExperiencia?: CampoExperiencia | null;
  anos: { ano: AnoEscolar }[];
}

export interface FiltrosHabilidade {
  termo: string;
  componente?: string;
}
