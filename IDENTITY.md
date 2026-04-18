# IDENTITY.md — podcache-app

## What This Is
- **Name:** podcache-app
- **Type:** Native mobile app (Expo + React Native)
- **Stack:** Expo SDK 51 + React Native 0.74 + Expo Router v3 + AsyncStorage + TypeScript
- **Deploy:** Replit mobile template
- **Status:** v1 build 2026-04-18

## Purpose
Turn podcasts into flashcards. v1 has **seeded sample podcasts + highlights + flashcards** (no real transcription in v1) — we validate the review UX first. Real audio pipeline comes in v2.

## Screens (v1)
1. **Onboarding** — splash + disclaimer "This is early access; v1 uses sample content." Acknowledge → /(tabs).
2. **Library** (`app/(tabs)/index.tsx`) — list of 3 seeded sample podcasts. Each shows title, host (fictional), episode count, "X highlights available." Tap → podcast detail.
3. **Podcast detail** (`app/podcast/[id].tsx`) — list of episodes with highlight count. Tap episode → highlight list. Each highlight: quote text, timestamp, "Add to review" button.
4. **Review** (`app/(tabs)/review.tsx`) — flashcard swipe review. Front: quote. Back: source episode + timestamp. Buttons: "Again / Hard / Good / Easy" (SM-2-lite spaced repetition intervals). Updates next-review date in storage.
5. **Stats** (`app/(tabs)/stats.tsx`) — cards/total, due today, streak days.
6. **Settings** (`app/(tabs)/settings.tsx`) — export JSON, reset, version info.

## Navigation
Bottom tabs: Library / Review / Stats / Settings (4 tabs).

## Data model
```ts
type Podcast = { id: string; title: string; host: string; episodes: Episode[] };
type Episode = { id: string; title: string; highlights: Highlight[] };
type Highlight = { id: string; quote: string; timestampSec: number; podcastId: string; episodeId: string };
type Card = { id: string; highlightId: string; due: number; interval: number; ease: number };
// Keys: podcache:v1:onboarded, podcache:v1:cards
```

## Seed data (`content/podcasts.ts`)
3 fictional podcasts, 2-3 episodes each, 5-8 highlights total. All quotes are **generic advice** (productivity, learning, etc.) — NOT copied from real podcasts.

## Tech config
- Expo SDK 51, RN 0.74, Expo Router v3.
- Dark-mode: bg `#0a0a0a`, ink `#f5f5f5`, accent `#f97316` (orange).
- `.replit`: run `npm run dev`, ports 5000+19000+19001.
- `package.json dev`: `expo start --web --port 5000`.
- `app.json` with `expo-router` plugin, web bundler metro.

## Non-negotiables
- **No real copyrighted podcast quotes.** All seed content is generic fictional.
- **Spaced-repetition math must be consistent** — pure function in `lib/srs.ts` with unit tests (at least 4 cases: correct-easy, correct-hard, wrong, first-review).
- **Works offline.**
- **No emojis.**

## Verification
`npm install` + `npm test` (srs tests pass) + `npm run dev` curl 200 with "PodCache" in HTML shell.

## File conventions
- `app/`, `lib/storage.ts`, `lib/srs.ts` + `srs.test.ts`, `content/podcasts.ts`
