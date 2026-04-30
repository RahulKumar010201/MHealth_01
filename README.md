# Mental Health AI

Mental Health AI is a supportive React app with:
- a personal dashboard for emotional check-ins,
- an AI-style mental health assistant chat,
- and an emotional assessment tool with basic urgency guidance.

## User-Friendly Local Setup

1. Install dependencies:
   - `npm install`
2. Create your local environment file:
   - `cp .env.example .env`
3. Start the app:
   - `npm run dev`
4. Open the URL shown in your terminal (usually `http://localhost:5173`).

## Environment Variables

These values can be customized in `.env`:

- `VITE_APP_NAME`: shown in the sidebar logo title.
- `VITE_DEFAULT_USER_NAME`: first-time default profile name.
- `VITE_SUPPORT_PHONE`: emergency number shown in the top header.

## What Was Made More Realistic

- Persistent user profile settings using local storage.
- Personalized greeting and context-aware assistant responses.
- Basic symptom urgency detection for high-risk keywords.
- Dedicated settings area for profile and care goals.
- Practical starter docs and `.env.example` for easier onboarding.

## Scripts

- `npm run dev` - start development server
- `npm run build` - build production bundle
- `npm run preview` - preview production build
- `npm run lint` - run ESLint
# Mental Health AI
