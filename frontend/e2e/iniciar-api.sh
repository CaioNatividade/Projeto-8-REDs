#!/bin/sh
# Sobe um banco vazio, aplica migrations e seed e inicia a API dos testes e2e.
set -e
cd "$(dirname "$0")"
docker compose up -d --wait --force-recreate

cd ../../backend
export DATABASE_URL='postgresql://reds:reds_e2e@localhost:5433/reds_e2e?schema=public'
export JWT_SECRET='apenas-para-testes-e2e'
export PORT=3100
npx --no-install prisma generate
npx --no-install prisma migrate deploy
npx --no-install prisma db seed
exec npx --no-install nest start
