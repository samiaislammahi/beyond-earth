# BEYOND EARTH – The Future of Space Textiles

An interactive research platform and virtual textile-engineering learning lab dedicated to spacesuit textile materials, functional surface treatments, and space-environment durability research.

Founded by **Samia Islam Mahi** (B.Sc. Textile Engineering Student, Jhenaidah Textile Engineering College / BUTEX).

## Features

- **Home (`/`)**: Interactive rotating 3D Earth & star field (`React Three Fiber`), mission overview, and glowing 16:9 Watch briefings (`VRpHuznm0j0` & `reuwxxFVM1c`, lazy-loaded, muted ambient playback).
- **About (`/about`)**: Our Story, Mission, Vision, and 6 Core Values.
- **Research (`/research`)**: Full research proposal (*"Development and Evaluation of Multifunctional Coated Textile Materials for Next-Generation Spacesuit Applications"*), sticky Table of Contents, Interactive Spacesuit Layer Explorer, animated 7-stage experimental workflow, animated timeline, interactive formula calculators, references, and testing standards.
- **Virtual Learning Lab (`/virtual-lab`)**: Welcome section, 6 dedicated module pages (`/virtual-lab/[slug]`, including Fiber Identification, Spacesuit Layer Explorer, Thermal Insulation, Textile Testing, plus 2 upcoming Coming Soon modules), online simulation workbench, digital observation table, real lab bench protocols, student project submissions with file uploads & admin approval (`/admin`), MCQ quizzes, and community discussions.
- **NASA Glenn Connect (`/nasa-connect`)**: Verified `nasa.gov` public researcher & facility directory, 4-step responsible contact guide, interactive academic email template builder, and community Q&A (with explicit non-affiliation disclaimer).
- **Founder (`/founder`)**: Academic background, research interests, Millennium Fellow Class of 2026 highlights, future research vision, direct email/LinkedIn links, and contact form.

## Tech Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- Framer Motion, GSAP ScrollTrigger, React Three Fiber + Drei, Lenis smooth scroll
- Supabase Auth, Postgres with Row-Level Security (RLS), and Storage (`@supabase/ssr`)
- Zod validation & Vitest unit/content-integrity tests

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables by copying `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
3. Apply the Supabase database & storage schema in `supabase/migrations/001_initial_schema.sql` using the Supabase SQL Editor or CLI.
4. *(Optional)* Add Samia Islam Mahi's portrait photograph at `public/images/founder.jpg`.
5. Run checks and start the app:
   ```bash
   npm test
   npm run lint
   npm run build
   npm run dev
   ```
