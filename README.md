# Soft Motion Studio

Production-ready starter for a Motion Designer portfolio and subtitle tool built with Next.js 14, TailwindCSS, Prisma, PostgreSQL and JWT admin auth.

## Fast launch
```bash
cp .env.launch.example .env
bash scripts/setup.sh
```

Open http://localhost:3000

## Manual setup
```bash
cp .env.launch.example .env
docker compose up -d postgres
npm install
npm run prisma:generate
npm run prisma:migrate
npm run db:seed
npm run dev
```

## Required env
- DATABASE_URL
- JWT_SECRET
- ADMIN_EMAIL
- ADMIN_PASSWORD
- NEXT_PUBLIC_SITE_URL

## Optional env
- CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET
- OPENAI_API_KEY

## Notes
- Replace demo media with Cloudinary assets
- Connect subtitle API to Whisper and FFmpeg
- Extend admin into full CRUD for all entities
