-- CreateEnum
CREATE TYPE "PerfilUsuario" AS ENUM ('DOCENTE', 'CURADOR', 'MODERADOR');

-- CreateEnum
CREATE TYPE "TipoMidia" AS ENUM ('VIDEO', 'JOGO', 'PDF', 'PODCAST');

-- CreateEnum
CREATE TYPE "StatusCuradoria" AS ENUM ('PENDENTE', 'APROVADO', 'AJUSTES_SOLICITADOS', 'REJEITADO');

-- CreateEnum
CREATE TYPE "OrigemMaterial" AS ENUM ('ARQUIVO', 'LINK');

-- CreateEnum
CREATE TYPE "StatusVerificacao" AS ENUM ('PENDENTE', 'LIBERADO', 'REPROVADO', 'NAO_APLICAVEL');

-- CreateEnum
CREATE TYPE "TipoOcorrenciaModeracao" AS ENUM ('SPAM', 'LINK_QUEBRADO', 'ANEXO');

-- CreateTable
CREATE TABLE "usuario" (
    "id" UUID NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha_hash" TEXT NOT NULL,
    "perfil" "PerfilUsuario" NOT NULL DEFAULT 'DOCENTE',

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "licenca" (
    "id" UUID NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "url" TEXT NOT NULL,

    CONSTRAINT "licenca_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "componente_curricular" (
    "id" UUID NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "componente_curricular_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ano_escolar" (
    "id" UUID NOT NULL,
    "etapa" TEXT NOT NULL,
    "rotulo" TEXT NOT NULL,

    CONSTRAINT "ano_escolar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "habilidade_bncc" (
    "id" UUID NOT NULL,
    "componente_id" UUID NOT NULL,
    "codigo" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,

    CONSTRAINT "habilidade_bncc_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "habilidade_ano" (
    "habilidade_id" UUID NOT NULL,
    "ano_id" UUID NOT NULL,

    CONSTRAINT "habilidade_ano_pkey" PRIMARY KEY ("habilidade_id","ano_id")
);

-- CreateTable
CREATE TABLE "recurso" (
    "id" UUID NOT NULL,
    "autor_id" UUID NOT NULL,
    "licenca_id" UUID NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "tipo_midia" "TipoMidia" NOT NULL,
    "status_curadoria" "StatusCuradoria" NOT NULL DEFAULT 'PENDENTE',
    "bloqueado_moderacao" BOOLEAN NOT NULL DEFAULT false,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "recurso_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "material_recurso" (
    "recurso_id" UUID NOT NULL,
    "origem" "OrigemMaterial" NOT NULL,
    "url_externa" TEXT,
    "chave_storage" TEXT,
    "tipo_mime" TEXT,
    "tamanho_bytes" BIGINT,
    "status_verificacao" "StatusVerificacao" NOT NULL,
    "verificado_em" TIMESTAMPTZ(6),

    CONSTRAINT "material_recurso_pkey" PRIMARY KEY ("recurso_id")
);

-- CreateTable
CREATE TABLE "recurso_habilidade" (
    "recurso_id" UUID NOT NULL,
    "habilidade_id" UUID NOT NULL,

    CONSTRAINT "recurso_habilidade_pkey" PRIMARY KEY ("recurso_id","habilidade_id")
);

-- CreateTable
CREATE TABLE "decisao_curadoria" (
    "id" UUID NOT NULL,
    "recurso_id" UUID NOT NULL,
    "curador_id" UUID NOT NULL,
    "resultado" "StatusCuradoria" NOT NULL,
    "justificativa" TEXT,
    "registrada_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "decisao_curadoria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ocorrencia_moderacao" (
    "id" UUID NOT NULL,
    "recurso_id" UUID NOT NULL,
    "moderador_id" UUID NOT NULL,
    "tipo" "TipoOcorrenciaModeracao" NOT NULL,
    "acao" TEXT NOT NULL,
    "detalhes" TEXT NOT NULL,
    "registrada_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ocorrencia_moderacao_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuario_email_key" ON "usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "licenca_codigo_key" ON "licenca"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "componente_curricular_nome_key" ON "componente_curricular"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "ano_escolar_etapa_rotulo_key" ON "ano_escolar"("etapa", "rotulo");

-- CreateIndex
CREATE UNIQUE INDEX "habilidade_bncc_codigo_key" ON "habilidade_bncc"("codigo");

-- CreateIndex
CREATE INDEX "habilidade_ano_ano_id_habilidade_id_idx" ON "habilidade_ano"("ano_id", "habilidade_id");

-- CreateIndex
CREATE INDEX "recurso_status_curadoria_criado_em_idx" ON "recurso"("status_curadoria", "criado_em");

-- CreateIndex
CREATE UNIQUE INDEX "material_recurso_chave_storage_key" ON "material_recurso"("chave_storage");

-- CreateIndex
CREATE INDEX "recurso_habilidade_habilidade_id_recurso_id_idx" ON "recurso_habilidade"("habilidade_id", "recurso_id");

-- CreateIndex
CREATE INDEX "decisao_curadoria_recurso_id_registrada_em_idx" ON "decisao_curadoria"("recurso_id", "registrada_em");

-- CreateIndex
CREATE INDEX "ocorrencia_moderacao_recurso_id_registrada_em_idx" ON "ocorrencia_moderacao"("recurso_id", "registrada_em");

-- AddForeignKey
ALTER TABLE "habilidade_bncc" ADD CONSTRAINT "habilidade_bncc_componente_id_fkey" FOREIGN KEY ("componente_id") REFERENCES "componente_curricular"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "habilidade_ano" ADD CONSTRAINT "habilidade_ano_habilidade_id_fkey" FOREIGN KEY ("habilidade_id") REFERENCES "habilidade_bncc"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "habilidade_ano" ADD CONSTRAINT "habilidade_ano_ano_id_fkey" FOREIGN KEY ("ano_id") REFERENCES "ano_escolar"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recurso" ADD CONSTRAINT "recurso_autor_id_fkey" FOREIGN KEY ("autor_id") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recurso" ADD CONSTRAINT "recurso_licenca_id_fkey" FOREIGN KEY ("licenca_id") REFERENCES "licenca"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "material_recurso" ADD CONSTRAINT "material_recurso_recurso_id_fkey" FOREIGN KEY ("recurso_id") REFERENCES "recurso"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recurso_habilidade" ADD CONSTRAINT "recurso_habilidade_recurso_id_fkey" FOREIGN KEY ("recurso_id") REFERENCES "recurso"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recurso_habilidade" ADD CONSTRAINT "recurso_habilidade_habilidade_id_fkey" FOREIGN KEY ("habilidade_id") REFERENCES "habilidade_bncc"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "decisao_curadoria" ADD CONSTRAINT "decisao_curadoria_recurso_id_fkey" FOREIGN KEY ("recurso_id") REFERENCES "recurso"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "decisao_curadoria" ADD CONSTRAINT "decisao_curadoria_curador_id_fkey" FOREIGN KEY ("curador_id") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ocorrencia_moderacao" ADD CONSTRAINT "ocorrencia_moderacao_recurso_id_fkey" FOREIGN KEY ("recurso_id") REFERENCES "recurso"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ocorrencia_moderacao" ADD CONSTRAINT "ocorrencia_moderacao_moderador_id_fkey" FOREIGN KEY ("moderador_id") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
