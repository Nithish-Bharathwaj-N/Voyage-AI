# ROAMIQ AI — Intelligent Travel Planning & Exploration Platform

**ROAMIQ AI** is an AI-powered travel planning, destination discovery, and collaborative itinerary platform built with Next.js 16, NestJS, Prisma, PostgreSQL, and Supabase.

## Live Deployments

- **Frontend (Vercel)**: [https://roamiq-ai.vercel.app](https://roamiq-ai.vercel.app)
- **Backend API (Railway)**: [https://api-production-ed6ac77b.up.railway.app](https://api-production-ed6ac77b.up.railway.app)
- **Repository**: [https://github.com/Nithish-Bharathwaj-N/roamiq](https://github.com/Nithish-Bharathwaj-N/roamiq)

## Key Features

- **AI Copilot & Trip Planner (`/ai/planner`)**: Generate multi-day itineraries tailored to your travel style, budget, and preferences.
- **Immersive Explore (`/explore`)**: Discover curated destinations with interactive 3D Earth visualization, rich spot guides, and server-side image proxying.
- **Trips & Reservations (`/trips`, `/reservations`)**: Manage planned journeys, day-by-day schedules, and bookings.
- **Groups & Collections (`/groups`, `/collections`)**: Collaborate on group trips and organize saved places into custom collections.
- **Explorer Profile (`/profile`)**: Live stats, recent trips, saved collections, activity timeline, and editable profile settings.

## Tech Stack

- **Frontend**: Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS, TanStack Query
- **Backend**: NestJS, Prisma ORM, PostgreSQL
- **Auth**: Supabase Auth (with automatic demo/mock mode when unconfigured)
- **Deployment**: Vercel (Frontend) + Railway (NestJS API + PostgreSQL)

## Local Development

```bash
# Install dependencies
pnpm install

# Generate Prisma client
cd packages/db && npx prisma generate && cd ../..

# Run frontend & backend
pnpm --filter web dev
pnpm --filter api dev
```
