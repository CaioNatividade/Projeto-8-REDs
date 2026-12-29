export interface ComponenteCurricular {
  id: string;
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
  componente: ComponenteCurricular;
  anos: { ano: AnoEscolar }[];
}

export interface FiltrosHabilidade {
  termo: string;
  componente?: string;
}
