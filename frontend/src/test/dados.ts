import type { HabilidadeBncc } from '@/types/bncc';
import type { Recurso } from '@/types/recurso';
import type { Usuario } from '@/types/usuario';

export const docente: Usuario = {
  id: 'u1',
  nome: 'Gabriel Toledo',
  email: 'gabriel@rede.local',
  perfil: 'DOCENTE',
};

export const admin: Usuario = {
  id: 'u2',
  nome: 'Admin da Rede',
  email: 'admin@rede.local',
  perfil: 'ADMIN',
};

export const habilidade: HabilidadeBncc = {
  id: 'h1',
  codigo: 'EF06HI07',
  descricao: 'Identificar aspectos das sociedades antigas.',
  componente: { id: 'c1', nome: 'História' },
  anos: [{ ano: { id: 'a1', rotulo: '6º ano', etapa: 'Ensino Fundamental' } }],
};

export const recurso: Recurso = {
  id: 'r1',
  titulo: 'Jogo de Cartas: Egito Antigo',
  descricao: 'Sequência didática com jogo de cartas.',
  tipoMidia: 'JOGO',
  criadoEm: '2026-12-20T12:00:00.000Z',
  autor: { id: docente.id, nome: docente.nome },
  licenca: {
    id: 'l1',
    codigo: 'CC-BY-4.0',
    nome: 'Creative Commons Atribuição',
    url: 'https://creativecommons.org/licenses/by/4.0/',
  },
  material: {
    origem: 'LINK',
    urlExterna: 'https://exemplo.edu.br/egito',
    tipoMime: null,
    tamanhoBytes: null,
    statusVerificacao: 'NAO_APLICAVEL',
  },
  habilidades: [{ habilidade }],
};
