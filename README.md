# JAMII ONE

JAMII ONE is a Vite + React + TypeScript frontend demo for a family and community app.
It currently uses demo data and browser-local state; accounts, synchronized messaging,
real-time family rooms, and calls need a live backend before they can be used by the
public.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`.

## Deploy on Vercel

1. Import `husseinibrahimissck-cmyk/Jami-one` from the Vercel dashboard.
2. Keep the project root at `.` and the framework preset as **Vite**.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy. Vercel will also redeploy when changes are pushed to `main`.

No environment variables are required for this demo. Do not add backend credentials
to the public repository. Configure any future backend credentials in Vercel's
Environment Variables settings instead.
