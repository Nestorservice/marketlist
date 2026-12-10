# MarketList

A French-language React prototype for organizing households from a shared dashboard. It includes an authentication screen and a household view with a sidebar; Firebase and Firestore provide the service layer.

## Run locally

With Node.js and npm installed, run:

```bash
npm ci
npm start
```

Open `http://localhost:3000/`. Use your own Firebase project for development and test accounts. `npm test` runs the React test runner; `npm run build` writes the production bundle to `build/`.

The app entry point is `src/App.js`, state providers are in `src/contexts/`, and Firebase integration is in `src/services/`. Treat `structure.md` as design notes rather than a list of shipped features.
