# ग्रामपंचायत मौजे नेज-शिवपुरी (GP Nej Portal)

Official static citizen information portal for **Gram Panchayat Mauje Nej-Shivpuri**, Tal. Hatkanangle, Dist. Kolhapur – 416110 (Established: 27 September 1953).

## Project Structure

```text
gp-nej-portal/
├── frontend/          # React 19 + Vite + Tailwind CSS v4 + i18next (MR / EN / HI)
├── .gitignore
└── README.md
```

## Frontend Local Setup

```bash
cd frontend
npm install
npm run dev
```

## Build & Test

```bash
cd frontend
npm test
npm run lint
npm run build
```

## Deployment Notes
- **Cloudflare Pages / Vercel**: Set **Root Directory** to `frontend`, Build Command to `npm run build`, and Output Directory to `dist`.
- **Developer**: Arovia Solutions
