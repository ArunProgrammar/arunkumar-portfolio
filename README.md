# Arunkumar K — Portfolio

A single-page React portfolio (Vite) for Arunkumar K, Frontend Engineer. Personal details live in `src/data/site.js`.

## Update your LinkedIn URL

Open `src/data/site.js` and replace this line with your real profile URL:

```js
export const LINKEDIN_URL = "YOUR_LINKEDIN_PROFILE_URL";
```

That constant is the only place the LinkedIn link is defined. Email is `profile.email` in the same file.

Requires Node.js 18 or newer (Vite 6 does not run on Node 16).

## Run locally

From this folder:

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in a browser.

## Production build

```bash
npm run build
```

The static site is written to `dist/`. Preview that build with:

```bash
npm run preview
```

## Deploy on Vercel

1. Create a GitHub repository.
2. Push this React project to GitHub.
3. Sign in to [Vercel](https://vercel.com).
4. Import the GitHub repository.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Deploy.

Vite is detected by Vercel in most cases. Confirm those two settings before the first deploy if the import screen asks for them.

## Deploy on Netlify (alternative)

1. Push the project to GitHub.
2. Sign in to [Netlify](https://www.netlify.com) and choose **Add new site** → **Import an existing project**.
3. Select the repository.
4. Build command: `npm run build`.
5. Publish directory: `dist`.
6. Deploy.

You can also drag the `dist` folder onto the Netlify drop zone after running `npm run build` locally. That publishes the current build only; it does not stay linked to Git.
