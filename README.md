# The Super App

A multi-feature React dashboard built from `spec.md`. It includes registration, category selection, weather, rotating news, notes, a countdown timer, and movie recommendations.

## Tech Stack

- React + Vite
- React Router DOM
- Zustand
- Axios
- Lucide React icons

## Setup

Install dependencies:

```bash
npm install
```

Create or update `.env` in the project root:

```env
VITE_OPENWEATHER_API_KEY=
VITE_NEWS_API_KEY=
VITE_OMDB_API_KEY=
VITE_DEFAULT_CITY=Bengaluru
```

The app works with fallback demo data if API keys are not provided.

## Run Locally

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## App Flow

1. Register at `/`.
2. Select at least 3 categories at `/categories`.
3. View dashboard widgets at `/dashboard`.
4. Explore movie recommendations at `/movies`.

## Notes

- Registration data, selected categories, and notes are persisted with Zustand local storage.
- Weather, news, and movie APIs use Vite environment variables.
- If an API key is missing or a request fails, the UI falls back to demo data.
