# Meridian — consultations

High-fidelity iOS prototype for discovering doctors, booking consultations, and joining the room.

See [DESIGN.md](./DESIGN.md) for the case study.

## Run

```bash
npm install
npm run dev
```

Open the local URL. On a phone, the frame goes full-bleed.

## GitHub Pages

Push `master`. GitHub Actions builds `dist` and publishes it.

In the GitHub repo: **Settings → Pages → Source → GitHub Actions**.

The live URL is `https://<user>.github.io/consultations-app/` for this project repo (or the root of a `*.github.io` user site).

## Stack

Vite, React 19, TypeScript. Visual language from Figma: Archivo, warm grey canvas, `#EC3013` accent, 0px radius.

## Primary path

Home → need → two ways to be seen → doctor list → profile → date/time → confirm → payment → success → visits → join.
