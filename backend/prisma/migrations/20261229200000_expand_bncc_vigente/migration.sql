-- CreateEnum
CREATE TYPE "EtapaBncc" AS ENUM ('EDUCACAO_INFANTIL', 'ENSINO_FUNDAMENTAL', 'ENSINO_MEDIO');

-- CreateEnum
CREATE TYPE "DocumentoBncc" AS ENUM ('BNCC_2018', 'COMPUTACAO_2022');

-- DropForeignKey
ALTER TABLE "habilidade_bncc" DROP CONSTRAINT "habilidade_bncc_componente_id_fkey";

-- AlterTable
ALTER TABLE "ano_escolar"
ADD COLUMN "codigo_externo" TEXT,
ADD COLUMN "ordem" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "segmento" TEXT;

-- AlterTable
ALTER TABLE "componente_curricular"
ADD COLUMN "slug" TEXT,
ADD COLUMN "tem_habilidades_proprias" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "habilidade_bncc"
ADD COLUMN "area_conhecimento_id" UUID,
ADD COLUMN "campo_experiencia_id" UUID,
ADD COLUMN "campos_atuacao" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
ADD COLUMN "documento" "DocumentoBncc" NOT NULL DEFAULT 'BNCC_2018',
ADD COLUMN "eixo" TEXT,
ADD COLUMN "etapa" "EtapaBncc" NOT NULL DEFAULT 'ENSINO_FUNDAMENTAL',
ADD COLUMN "fonte_pdf" TEXT,
ADD COLUMN "objetos_conhecimento" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
ADD COLUMN "pratica_linguagem" TEXT,
ADD COLUMN "unidade_tematica" TEXT,
ALTER COLUMN "componente_id" DROP NOT NULL;

-- CreateTable
CREATE TABLE "area_conhecimento" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "etapa" "EtapaBncc" NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "area_conhecimento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campo_experiencia" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "sigla" TEXT NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "campo_experiencia_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "area_conhecimento_slug_key" ON "area_conhecimento"("slug");

-- CreateIndex
CREATE INDEX "area_conhecimento_etapa_idx" ON "area_conhecimento"("etapa");

-- CreateIndex
CREATE UNIQUE INDEX "campo_experiencia_slug_key" ON "campo_experiencia"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "campo_experiencia_sigla_key" ON "campo_experiencia"("sigla");

-- CreateIndex
CREATE UNIQUE INDEX "ano_escolar_codigo_externo_key" ON "ano_escolar"("codigo_externo");

-- CreateIndex
CREATE INDEX "ano_escolar_ordem_idx" ON "ano_escolar"("ordem");

-- CreateIndex
CREATE UNIQUE INDEX "componente_curricular_slug_key" ON "componente_curricular"("slug");

-- CreateIndex
CREATE INDEX "habilidade_bncc_componente_id_idx" ON "habilidade_bncc"("componente_id");

-- CreateIndex
CREATE INDEX "habilidade_bncc_area_conhecimento_id_idx" ON "habilidade_bncc"("area_conhecimento_id");

-- CreateIndex
CREATE INDEX "habilidade_bncc_campo_experiencia_id_idx" ON "habilidade_bncc"("campo_experiencia_id");

-- CreateIndex
CREATE INDEX "habilidade_bncc_etapa_idx" ON "habilidade_bncc"("etapa");

-- CreateIndex
CREATE INDEX "habilidade_bncc_documento_idx" ON "habilidade_bncc"("documento");

-- AddForeignKey
ALTER TABLE "habilidade_bncc" ADD CONSTRAINT "habilidade_bncc_componente_id_fkey" FOREIGN KEY ("componente_id") REFERENCES "componente_curricular"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "habilidade_bncc" ADD CONSTRAINT "habilidade_bncc_area_conhecimento_id_fkey" FOREIGN KEY ("area_conhecimento_id") REFERENCES "area_conhecimento"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "habilidade_bncc" ADD CONSTRAINT "habilidade_bncc_campo_experiencia_id_fkey" FOREIGN KEY ("campo_experiencia_id") REFERENCES "campo_experiencia"("id") ON DELETE SET NULL ON UPDATE CASCADE;
