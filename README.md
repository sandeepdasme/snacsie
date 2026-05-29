# Versa — Product Landing Page

A production-grade SaaS marketing landing page built with TanStack Start, React 19, and Tailwind CSS v4. The site showcases a fictional deployment platform called **Versa** and includes a full set of landing page sections: sticky navigation, hero with an animated analytics mockup, feature highlights, testimonials, a call-to-action banner, and a footer with newsletter signup.

## Tech stack

- **TanStack Start** (React 19) — file-based routing and SSR
- **Tailwind CSS v4** — utility-first styling
- **Lucide React** — icon set
- **Google Fonts** — Syne (display/headings) + DM Sans (body)
- **Netlify** — hosting and deployment

## Running locally

```bash
npm install
npm run dev        # starts dev server at http://localhost:3000
```

Or with the Netlify CLI for full platform emulation:

```bash
netlify dev        # starts at http://localhost:8888
```

## Pages

| Route | Description |
|-------|-------------|
| `/`   | Main landing page (hero, features, testimonials, CTA, footer) |
| `/faq`| Frequently Asked Questions accordion page |
