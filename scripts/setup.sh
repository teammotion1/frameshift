#!/usr/bin/env bash
set -e
cp .env.launch.example .env 2>/dev/null || true
npm install
npm run prisma:generate
docker compose up -d postgres || true
npm run prisma:migrate
npm run db:seed
npm run dev
