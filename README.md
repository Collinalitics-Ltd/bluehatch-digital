# BlueHatch Digital

[![Build](https://github.com/Collinalitics-Ltd/bluehatch-digital/actions/workflows/site-check.yml/badge.svg)](https://github.com/Collinalitics-Ltd/bluehatch-digital/actions/workflows/site-check.yml)

BlueHatch Digital is a software and digital products brand in development at [Collinalitics Ltd](https://www.collinalitics.co.uk). This repository holds its website and its first free tools for small businesses.

> **Status: preview.** The free tools work in full. Roadmap features, subscriptions and digital products are clearly marked as not yet released. This build has no payments, sign-in, customer database or server-side AI.

## Contents

- [What's included](#whats-included)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Before a commercial launch](#before-a-commercial-launch)
- [Licence](#licence)

## What's included

### Free tools

All processing happens in the visitor's browser. Files are never uploaded to a server.

- **CSV Data Explorer** (`/tools/data-explorer`): reads a CSV file, calculates key metrics, groups and compares values, writes a first observation and exports a CSV summary. It accepts files up to 5 MB, analyses up to 10,000 rows and handles up to 50 columns, including quoted values and escaped quotes. A sample file is at `public/sample-sales.csv`.
- **Pricing calculator** (`/tools/pricing-calculator`): an interactive unit economics and margin calculator.

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page with product positioning and an illustrative dashboard (demo data, not customer data) |
| `/platform` | Software roadmap and what is available today |
| `/tools` | Free tools catalogue |
| `/products` | Planned digital products (no purchases yet) |
| `/pricing` | The free plan, plus future paid plans marked as concepts |
| `/about`, `/contact` | Company information |
| `/legal/privacy`, `/legal/terms` | Privacy notice and terms for the preview |

## Tech stack

- Next.js 16 (App Router), React 19 and TypeScript
- Custom CSS and Lucide icons, with accessible labels and reduced-motion support
- No cookies, API keys, database or authentication needed for the current tools
- GitHub Actions runs a type check and a production build on every push and pull request

## Getting started

You need Node.js 22 or later.

```bash
git clone https://github.com/Collinalitics-Ltd/bluehatch-digital.git
cd bluehatch-digital
npm install
npm run dev
```

Open http://localhost:3000. In GitHub Codespaces, open port 3000 from the **Ports** tab.

Before opening a pull request, run the same checks as CI:

```bash
npm run typecheck
npm run build
```

## Project structure

| Path | What it holds |
| --- | --- |
| `app/` | Pages and routes (Next.js App Router) |
| `components/` | Shared interface components |
| `public/` | Favicon, robots.txt and the sample CSV |
| `Dockerfile` | Standalone production image for Docker hosts |
| `.github/workflows/` | Type check and build workflow |

## Deployment

The site is not yet deployed publicly. When it is reviewed and ready:

- **Coolify or any Docker host:** build with the root `Dockerfile` and expose port **3000**. The image runs the Next.js standalone server.
- **Vercel:** import the repository and choose the Next.js framework preset (`vercel.json` is included).

## Before a commercial launch

1. Confirm trade name and trademark clearance for **BlueHatch**, and its relationship to Collinalitics Ltd.
2. Review the terms and privacy notice for the real controller details and hosting.
3. Build and test paid products, customer support, consumer-law information and payments before enabling sales.
4. For AI features, add authenticated server-side endpoints, store provider keys as secrets, and set usage limits, spending controls and data governance.
5. Use anonymised sample data when testing with business records.

## Licence

Copyright © Collinalitics Ltd. All rights reserved. The code is public so it can be reviewed, but it is not open source: no licence is granted to copy, modify or redistribute it without written permission.
