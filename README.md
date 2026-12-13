# adoptNest - Evaluation III

Run:
    npm install
    npm run dev
    npm test          (tests)
    npm run build     (production build)

Demo login: admin / 1234

Pages: Home (search + filter + animals from API), Animal Details (/animals/:id), Adopt (/adopt and /adopt/:id, protected, nested route),
Rescue (/rescue - add a rescued animal), Favorites, My Requests (protected), About, Login, 404.

New in Evaluation III:
- REST API: Dog CEO API + The Cat API (src/api/animalsApi.js) with loading, error (Try Again) and empty states
- Hooks: useState, useEffect, useRef, useMemo, useCallback (+ custom hook useLoadAnimals)
- Nested route: /adopt -> index + :id
- Performance: React.lazy + Suspense (code splitting), React.memo on AnimalCard
- Tests: Vitest + React Testing Library (src/__tests__)
- Deployment files: public/_redirects (Netlify), vercel.json (Vercel)
