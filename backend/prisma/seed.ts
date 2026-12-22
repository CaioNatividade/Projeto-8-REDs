import 'dotenv/config';
import { randomBytes, scryptSync } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  OrigemMaterial,
  PerfilUsuario,
  PrismaClient,
  StatusCuradoria,
  StatusVerificacao,
  TipoMidia,
} from '@prisma/client';

const __dirname = dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();

interface BnccSeedData {
  componentes: string[];
  anos: Array<{ etapa: string; rotulo: string }>;
  habilidades: Array<{
    codigo: string;
    componente: string;
    anos: string[];
    descricao: string;
  }>;
}

function hashSenha(senha: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(senha, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  const bnccPath = join(__dirname, 'data', 'bncc-inicial.json');
  const bnccData = JSON.parse(readFileSync(bnccPath, 'utf-8')) as BnccSeedData;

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

  const componentesMap = new Map<string, string>();
  for (const nome of bnccData.componentes) {
    const comp = await prisma.componenteCurricular.upsert({
      where: { nome },
      update: {},
      create: { nome },
    });
    componentesMap.set(nome, comp.id);
  }

  const anosMap = new Map<string, string>();
  for (const ano of bnccData.anos) {
    const registro = await prisma.anoEscolar.upsert({
      where: {
        etapa_rotulo: {
          etapa: ano.etapa,
          rotulo: ano.rotulo,
        },
      },
      update: {},
      create: ano,
    });
    anosMap.set(ano.rotulo, registro.id);
  }

  const habilidadesMap = new Map<string, string>();
  for (const hab of bnccData.habilidades) {
    const componenteId = componentesMap.get(hab.componente);
    if (!componenteId) {
      throw new Error(`Componente curricular não encontrado: ${hab.componente}`);
    }

    const habilidade = await prisma.habilidadeBncc.upsert({
      where: { codigo: hab.codigo },
      update: {
        descricao: hab.descricao,
        componenteId,
      },
      create: {
        codigo: hab.codigo,
        descricao: hab.descricao,
        componenteId,
      },
    });
    habilidadesMap.set(hab.codigo, habilidade.id);

    for (const rotuloAno of hab.anos) {
      const anoId = anosMap.get(rotuloAno);
      if (!anoId) {
        throw new Error(`Ano escolar não encontrado: ${rotuloAno}`);
      }
      await prisma.habilidadeAno.upsert({
        where: {
          habilidadeId_anoId: {
            habilidadeId: habilidade.id,
            anoId,
          },
        },
        update: {},
        create: {
          habilidadeId: habilidade.id,
          anoId,
        },
      });
    }
  }

  const senhaPadrao = hashSenha('Demo@2026');

  const docente = await prisma.usuario.upsert({
    where: { email: 'docente.demo@rede.local' },
    update: { nome: 'Prof. Gabriel Toledo (Demo)', perfil: PerfilUsuario.DOCENTE },
    create: {
      nome: 'Prof. Gabriel Toledo (Demo)',
      email: 'docente.demo@rede.local',
      senhaHash: senhaPadrao,
      perfil: PerfilUsuario.DOCENTE,
    },
  });

  const curador = await prisma.usuario.upsert({
    where: { email: 'curador.demo@rede.local' },
    update: { nome: 'Profa. Valéria Campos (Demo)', perfil: PerfilUsuario.CURADOR },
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
    update: { nome: 'Administrador da Rede (Demo)', perfil: PerfilUsuario.ADMIN },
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

  console.log('Seed concluído: licenças, BNCC, usuários demo (incluindo ADMIN) e recurso exemplo.');
}

main()
  .catch((erro) => {
    console.error('Erro ao executar seed:', erro);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
