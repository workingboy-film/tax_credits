# Working Boy Tax Credits

Temporary React/Vite page for a separate Working Boy state tax credit project.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Supabase wiring

The app expects:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

A placeholder migration lives in `supabase/migrations/20260522000000_create_working_boy_projects.sql` to create a lightweight `working_boy_projects` table and seed a `Working Boy` project record.

## Deploy

This repo is configured for GitHub Pages through `.github/workflows/deploy.yml`. Pushing to `main` builds the Vite app and deploys the `dist/` folder.
