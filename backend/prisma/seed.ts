import 'dotenv/config';
import { randomBytes, scryptSync } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DocumentoBncc,
  EtapaBncc,
  OrigemMaterial,
  PerfilUsuario,
  PrismaClient,
  StatusCuradoria,
  StatusVerificacao,
  TipoMidia,
} from '@prisma/client';

const __dirname = dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();

type EtapaSlug = 'educacao_infantil' | 'ensino_fundamental' | 'ensino_medio';
type DocumentoSlug = 'bncc-2018' | 'computacao-2022';

interface BnccVigenteData {
  etapas: Array<{
    slug: EtapaSlug;
    sigla: string;
    nome: string;
    ordem: number;
  }>;
  anos_escolares: Array<{
    id: string;
    etapa: EtapaSlug;
    codigo: string;
    rotulo: string;
    segmento: string | null;
    ordem: number;
  }>;
  areas_conhecimento: Array<{
    slug: string;
    etapa: EtapaSlug;
    nome: string;
  }>;
  componentes_curriculares: Array<{
    slug: string;
    nome: string;
    tem_habilidades_proprias: boolean;
  }>;
  campos_experiencia: Array<{
    slug: string;
    sigla: string;
    nome: string;
  }>;
  habilidades: Array<{
    codigo: string;
    descricao: string;
    etapa: EtapaSlug;
    documento: DocumentoSlug;
    componente_slug: string | null;
    area_conhecimento_slug: string | null;
    campo_experiencia_slug: string | null;
    anos_ids: string[];
    organizacao: {
      unidade_tematica: string | null;
      eixo: string | null;
      pratica_linguagem: string | null;
      campos_atuacao: string[];
    };
    objetos_conhecimento: string[];
    fonte_pdf: string | null;
  }>;
}

const ETAPA_ENUM_MAP: Record<EtapaSlug, EtapaBncc> = {
  educacao_infantil: EtapaBncc.EDUCACAO_INFANTIL,
  ensino_fundamental: EtapaBncc.ENSINO_FUNDAMENTAL,
  ensino_medio: EtapaBncc.ENSINO_MEDIO,
};

const DOCUMENTO_ENUM_MAP: Record<DocumentoSlug, DocumentoBncc> = {
  'bncc-2018': DocumentoBncc.BNCC_2018,
  'computacao-2022': DocumentoBncc.COMPUTACAO_2022,
};

function hashSenha(senha: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(senha, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  const bnccPath = join(__dirname, 'data', 'bncc-oficial-vigente.json');
  const bnccData = JSON.parse(
    readFileSync(bnccPath, 'utf-8'),
  ) as BnccVigenteData;

  const licencas = [
    {
      codigo: 'CC-BY-4.0',
      nome: 'Creative Commons Atribuição 4.0 Internacional',
      url: 'https://creativecommons.org/licenses/by/4.0/deed.pt-br',
    },
    {
      codigo: 'CC-BY-SA-4.0',
      nome: 'Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional',
      url: 'https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br',
    },
    {
      codigo: 'CC0-1.0',
      nome: 'Creative Commons CC0 1.0 Dedicação ao Domínio Público',
      url: 'https://creativecommons.org/publicdomain/zero/1.0/deed.pt-br',
    },
  ];

  for (const licenca of licencas) {
    await prisma.licenca.upsert({
      where: { codigo: licenca.codigo },
      update: { nome: licenca.nome, url: licenca.url },
      create: licenca,
    });
  }

  const etapaNomePorSlug = new Map<EtapaSlug, string>(
    bnccData.etapas.map((etapa) => [etapa.slug, etapa.nome]),
  );

  const componentesMap = new Map<string, string>();
  for (const comp of bnccData.componentes_curriculares) {
    const registro = await prisma.componenteCurricular.upsert({
      where: { nome: comp.nome },
      update: {
        slug: comp.slug,
        temHabilidadesProprias: comp.tem_habilidades_proprias,
      },
      create: {
        slug: comp.slug,
        nome: comp.nome,
        temHabilidadesProprias: comp.tem_habilidades_proprias,
      },
    });
    componentesMap.set(comp.slug, registro.id);
  }

  const areasMap = new Map<string, string>();
  for (const area of bnccData.areas_conhecimento) {
    const registro = await prisma.areaConhecimento.upsert({
      where: { slug: area.slug },
      update: {
        etapa: ETAPA_ENUM_MAP[area.etapa],
        nome: area.nome,
      },
      create: {
        slug: area.slug,
        etapa: ETAPA_ENUM_MAP[area.etapa],
        nome: area.nome,
      },
    });
    areasMap.set(area.slug, registro.id);
  }

  const camposMap = new Map<string, string>();
  for (const campo of bnccData.campos_experiencia) {
    const registro = await prisma.campoExperiencia.upsert({
      where: { slug: campo.slug },
      update: {
        sigla: campo.sigla,
        nome: campo.nome,
      },
      create: {
        slug: campo.slug,
        sigla: campo.sigla,
        nome: campo.nome,
      },
    });
    camposMap.set(campo.slug, registro.id);
  }

  const anosMap = new Map<string, string>();
  for (const ano of bnccData.anos_escolares) {
    const etapaNome = etapaNomePorSlug.get(ano.etapa);
    if (!etapaNome) {
      throw new Error(`Etapa não encontrada para o ano escolar: ${ano.id}`);
    }

    const registro = await prisma.anoEscolar.upsert({
      where: {
        etapa_rotulo: {
          etapa: etapaNome,
          rotulo: ano.rotulo,
        },
      },
      update: {
        codigoExterno: ano.id,
        segmento: ano.segmento,
        ordem: ano.ordem,
      },
      create: {
        codigoExterno: ano.id,
        etapa: etapaNome,
        rotulo: ano.rotulo,
        segmento: ano.segmento,
        ordem: ano.ordem,
      },
    });
    anosMap.set(ano.id, registro.id);
  }

  const habilidadesPayload = bnccData.habilidades.map((hab) => {
    const componenteId = hab.componente_slug
      ? (componentesMap.get(hab.componente_slug) ?? null)
      : null;
    if (hab.componente_slug && !componenteId) {
      throw new Error(
        `Componente curricular não encontrado: ${hab.componente_slug}`,
      );
    }

    const areaConhecimentoId = hab.area_conhecimento_slug
      ? (areasMap.get(hab.area_conhecimento_slug) ?? null)
      : null;
    if (hab.area_conhecimento_slug && !areaConhecimentoId) {
      throw new Error(
        `Área do conhecimento não encontrada: ${hab.area_conhecimento_slug}`,
      );
    }

    const campoExperienciaId = hab.campo_experiencia_slug
      ? (camposMap.get(hab.campo_experiencia_slug) ?? null)
      : null;
    if (hab.campo_experiencia_slug && !campoExperienciaId) {
      throw new Error(
        `Campo de experiência não encontrado: ${hab.campo_experiencia_slug}`,
      );
    }

    return {
      codigo: hab.codigo,
      descricao: hab.descricao,
      etapa: ETAPA_ENUM_MAP[hab.etapa],
      documento: DOCUMENTO_ENUM_MAP[hab.documento],
      componenteId,
      areaConhecimentoId,
      campoExperienciaId,
      unidadeTematica: hab.organizacao.unidade_tematica,
      eixo: hab.organizacao.eixo,
      praticaLinguagem: hab.organizacao.pratica_linguagem,
      camposAtuacao: hab.organizacao.campos_atuacao,
      objetosConhecimento: hab.objetos_conhecimento,
      fontePdf: hab.fonte_pdf,
    };
  });

  const existentesAntes = await prisma.habilidadeBncc.findMany({
    select: { codigo: true },
  });
  const codigosJaExistentes = new Set(
    existentesAntes.map((item) => item.codigo),
  );

  await prisma.habilidadeBncc.createMany({
    data: habilidadesPayload,
    skipDuplicates: true,
  });

  const habilidadesParaAtualizar = habilidadesPayload.filter((item) =>
    codigosJaExistentes.has(item.codigo),
  );

  // Atualiza registros pré-existentes (ex.: amostra anterior) em lotes para manter idempotência
  const tamanhoLote = 100;
  for (let i = 0; i < habilidadesParaAtualizar.length; i += tamanhoLote) {
    const lote = habilidadesParaAtualizar.slice(i, i + tamanhoLote);
    await prisma.$transaction(
      lote.map((item) =>
        prisma.habilidadeBncc.update({
          where: { codigo: item.codigo },
          data: {
            descricao: item.descricao,
            etapa: item.etapa,
            documento: item.documento,
            componenteId: item.componenteId,
            areaConhecimentoId: item.areaConhecimentoId,
            campoExperienciaId: item.campoExperienciaId,
            unidadeTematica: item.unidadeTematica,
            eixo: item.eixo,
            praticaLinguagem: item.praticaLinguagem,
            camposAtuacao: item.camposAtuacao,
            objetosConhecimento: item.objetosConhecimento,
            fontePdf: item.fontePdf,
          },
        }),
      ),
    );
  }

  const existentes = await prisma.habilidadeBncc.findMany({
    select: { id: true, codigo: true },
  });
  const habilidadesMap = new Map<string, string>(
    existentes.map((item) => [item.codigo, item.id]),
  );

  const vinculosAno: Array<{ habilidadeId: string; anoId: string }> = [];
  for (const hab of bnccData.habilidades) {
    const habilidadeId = habilidadesMap.get(hab.codigo);
    if (!habilidadeId) {
      throw new Error(`Habilidade não encontrada após inserção: ${hab.codigo}`);
    }

    for (const anoCodigo of hab.anos_ids) {
      const anoId = anosMap.get(anoCodigo);
      if (!anoId) {
        throw new Error(`Ano escolar não encontrado: ${anoCodigo}`);
      }
      vinculosAno.push({ habilidadeId, anoId });
    }
  }

  await prisma.habilidadeAno.createMany({
    data: vinculosAno,
    skipDuplicates: true,
  });

  const senhaPadrao = hashSenha('Demo@2026');

  const docente = await prisma.usuario.upsert({
    where: { email: 'docente.demo@rede.local' },
    update: {
      nome: 'Prof. Gabriel Toledo (Demo)',
      perfil: PerfilUsuario.DOCENTE,
    },
    create: {
      nome: 'Prof. Gabriel Toledo (Demo)',
      email: 'docente.demo@rede.local',
      senhaHash: senhaPadrao,
      perfil: PerfilUsuario.DOCENTE,
    },
  });

  const curador = await prisma.usuario.upsert({
    where: { email: 'curador.demo@rede.local' },
    update: {
      nome: 'Profa. Valéria Campos (Demo)',
      perfil: PerfilUsuario.CURADOR,
    },
    create: {
      nome: 'Profa. Valéria Campos (Demo)',
      email: 'curador.demo@rede.local',
      senhaHash: senhaPadrao,
      perfil: PerfilUsuario.CURADOR,
    },
  });

  await prisma.usuario.upsert({
    where: { email: 'moderador.demo@rede.local' },
    update: { nome: 'Henrique Soares (Demo)', perfil: PerfilUsuario.MODERADOR },
    create: {
      nome: 'Henrique Soares (Demo)',
      email: 'moderador.demo@rede.local',
      senhaHash: senhaPadrao,
      perfil: PerfilUsuario.MODERADOR,
    },
  });

  await prisma.usuario.upsert({
    where: { email: 'admin.demo@rede.local' },
    update: {
      nome: 'Administrador da Rede (Demo)',
      perfil: PerfilUsuario.ADMIN,
    },
    create: {
      nome: 'Administrador da Rede (Demo)',
      email: 'admin.demo@rede.local',
      senhaHash: senhaPadrao,
      perfil: PerfilUsuario.ADMIN,
    },
  });

  const licencaCcBy = await prisma.licenca.findUniqueOrThrow({
    where: { codigo: 'CC-BY-4.0' },
  });

  const existeExemplo = await prisma.recurso.findFirst({
    where: { titulo: 'Jogo de Cartas: Egito Antigo' },
  });

  if (!existeExemplo) {
    const habHistoria = habilidadesMap.get('EF06HI07');
    if (habHistoria) {
      await prisma.recurso.create({
        data: {
          autorId: docente.id,
          licencaId: licencaCcBy.id,
          titulo: 'Jogo de Cartas: Egito Antigo',
          descricao:
            'Sequência didática com jogo de cartas digital sobre cultura material do Egito Antigo.',
          tipoMidia: TipoMidia.JOGO,
          statusCuradoria: StatusCuradoria.APROVADO,
          bloqueadoModeracao: false,
          material: {
            create: {
              origem: OrigemMaterial.LINK,
              urlExterna: 'https://exemplo.edu.br/reds/egito-antigo',
              statusVerificacao: StatusVerificacao.NAO_APLICAVEL,
            },
          },
          habilidades: {
            create: [{ habilidadeId: habHistoria }],
          },
          decisoesCuradoria: {
            create: {
              curadorId: curador.id,
              resultado: StatusCuradoria.APROVADO,
              justificativa: 'Alinhamento validado com a habilidade EF06HI07.',
            },
          },
        },
      });
    }
  }

  console.log(
    `Seed concluído: ${licencas.length} licenças, ${componentesMap.size} componentes, ${areasMap.size} áreas, ${camposMap.size} campos de experiência, ${anosMap.size} anos/faixas, ${habilidadesPayload.length} habilidades BNCC (${vinculosAno.length} vínculos ano), usuários demo (incluindo ADMIN) e recurso exemplo.`,
  );
}

main()
  .catch((erro) => {
    console.error('Erro ao executar seed:', erro);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
