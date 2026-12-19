# Blanket Run — Winter Donation Logistics Platform

Real-time winter donation logistics platform built for **AWS Winter Hacks 2026**. Connects volunteer drop-off hubs, delivery volunteers, and shelters needing winter supplies.

**Live Demo:** https://blanket-run-aws.vercel.app  
**API:** https://78t2mg3sk6.execute-api.us-east-1.amazonaws.com/Prod/

---

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Frontend      │────▶│   API Gateway    │────▶│   Lambda        │
│   (React/Vite)  │     │   (REST + CORS)  │     │   (Node.js 18)  │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
                                                          │
                                              ┌───────────┴───────────┐
                                              ▼                       ▼
                                     ┌───────────────┐       ┌───────────────┐
                                     │ DynamoDB      │       │ DynamoDB      │
                                     │ blanket-run-  │       │ blanket-run-  │
                                     │ bundles       │       │ requests      │
                                     └───────────────┘       └───────────────┘
```

---

## Features

### Three Views
| View | Purpose |
|------|---------|
| **Volunteer Feed** | Browse available bundles, claim for delivery, track my claims |
| **Drop-off Hub** | Log new donation bundles (hub name, address, item type, quantity) |
| **Shelter Board** | Create shelter requests, view fulfillment progress, mark fulfilled |

### Core Flows
- **Identity Toggle** — Switch between Volunteer A / B (persisted in localStorage)
- **Atomic Claim** — `ConditionExpression` prevents double-claim (returns 409 on conflict)
- **Atomic Deliver** — `TransactWriteItems` updates bundle + shelter atomically
- **Atomic Release** — Revert claim with condition check
- **Real-time KPIs** — Total bundles, available, claimed, delivered, urgent shelters

### Visual Design
- Warm alabaster canvas with semantic status colors
- Gradient orbs + noise texture + floating particles (respects `prefers-reduced-motion`)
- Status-based card accents: 🎁 Available, 🌲 Claimed, ❄️ Delivered
- Pine branch navbar accent + gradient top line
- Winter-themed empty states (GiftBox, WarmHut, Snowflake)
- Shimmer progress bars, tabular numbers (JetBrains Mono)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 5, Tailwind 3, Lucide React |
| Backend | Node.js 18, AWS SDK v3 (modular clients) |
| Database | DynamoDB (on-demand → provisioned 5 RCU/WCU) |
| API | API Gateway REST + CORS |
| Deploy (Backend) | AWS SAM / CloudFormation |
| Deploy (Frontend) | Vercel (auto-deploy from Git) |
| Fonts | Fraunces (headings), DM Sans (UI), JetBrains Mono (numbers) |

---

## Project Structure

```
aws-winterhack/
├── frontend/                    # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # Button, Input, Select, Modal, Toast, Skeleton, ProgressBar, Navbar, KPIStrip
│   │   │   ├── layout/          # IdentityToggle, Navbar, KPIStrip
│   │   │   ├── volunteer/       # VolunteerFeed, BundleCard, BundleFilters
│   │   │   ├── hub/             # HubView, InventoryTable, BundleForm, BundleModal
│   │   │   └── shelter/         # ShelterBoard, ShelterCard, ShelterForm, ShelterModal, ProgressBar
│   │   ├── hooks/               # useBundles, useShelters, useIdentity
│   │   ├── api.js               # API client with error handling
│   │   ├── App.jsx              # Root with atmospheric background
│   │   ├── main.jsx
│   │   └── index.css            # Design system + animations
│   ├── tailwind.config.js       # Extended colors, gradients, animations
│   ├── vite.config.js
│   └── package.json
│
├── backend/                     # Node.js Lambda + SAM
│   ├── src/
│   │   ├── handlers/            # 7 Lambda handlers
│   │   │   ├── getBundles.js
│   │   │   ├── createBundle.js
│   │   │   ├── claimBundle.js
│   │   │   ├── deliverBundle.js
│   │   │   ├── releaseBundle.js
│   │   │   ├── getShelters.js
│   │   │   └── upsertShelter.js
│   │   ├── utils/
│   │   │   ├── dynamo.js        # DynamoDB DocumentClient singleton
│   │   │   └── http.js          # Response helpers
│   │   └── index.js             # Lambda entry point (router)
│   ├── scripts/
│   │   ├── create-tables.js     # Creates DynamoDB tables
│   │   ├── seed.js              # Seeds 5 bundles + 3 shelters
│   │   └── table-definitions.json
│   ├── template.yaml            # SAM template
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Local Development

### Prerequisites
- Node.js 18+
- AWS CLI configured (`aws configure`)
- SAM CLI (`brew install aws/tap/aws-sam-cli`)

### Frontend
```bash
cd frontend
npm install
npm run dev          # http://localhost:3000
npm run build        # Production build to dist/
```

### Backend (Local SAM)
```bash
cd backend
npm install

# Create DynamoDB tables (one-time)
node scripts/create-tables.js

# Seed demo data
node scripts/seed.js

# Deploy to AWS
sam deploy --stack-name blanket-run --region us-east-1 --resolve-s3 --capabilities CAPABILITY_IAM
```

### Environment Variables
**Frontend** (`.env.local` or Vercel dashboard):
```
VITE_API_BASE_URL=https://78t2mg3sk6.execute-api.us-east-1.amazonaws.com/Prod
```

**Backend** (SAM template / Lambda env):
```
BUNDLES_TABLE=blanket-run-bundles
REQUESTS_TABLE=blanket-run-requests
AWS_REGION=us-east-1
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/bundles` | List bundles (query: `status`, `claimedBy`) |
| POST | `/bundles` | Create bundle |
| POST | `/bundles/{id}/claim` | Claim bundle (body: `volunteerId`) |
| POST | `/bundles/{id}/deliver` | Deliver bundle |
| POST | `/bundles/{id}/release` | Release claim |
| GET | `/shelters` | List shelters |
| POST | `/shelters` | Create/update shelter request |

---

## DynamoDB Schema

### `blanket-run-bundles` (PK: `bundleId`)
```json
{
  "bundleId": "uuid",
  "hubName": "string",
  "hubAddress": "string",
  "itemType": "blankets|sleeping_bags|thermal_kits|winter_clothing",
  "quantity": "number",
  "status": "AVAILABLE|CLAIMED|DELIVERED",
  "claimedBy": "volunteer-a|volunteer-b|null",
  "claimedAt": "ISO8601|null",
  "claimExpiresAt": "ISO8601|null",
  "targetShelterId": "string|null",
  "deliveredAt": "ISO8601|null",
  "createdAt": "ISO8601"
}
```

### `blanket-run-requests` (PK: `shelterId`)
```json
{
  "shelterId": "uuid",
  "shelterName": "string",
  "address": "string",
  "itemType": "blankets|sleeping_bags|thermal_kits|winter_clothing",
  "neededQty": "number",
  "fulfilledQty": "number",
  "urgency": "URGENT|NORMAL",
  "status": "OPEN|FULFILLED",
  "updatedAt": "ISO8601"
}
```

---

## Deployment

### Backend (AWS SAM)
```bash
cd backend
sam deploy --stack-name blanket-run --region us-east-1 --resolve-s3 --capabilities CAPABILITY_IAM
```
Outputs: API Gateway URL, DynamoDB table names, Lambda ARNs

### Frontend (Vercel)
```bash
cd frontend
npx vercel --prod
# Set VITE_API_BASE_URL in Vercel dashboard → Environment Variables
```

**Custom Domain:** Add in Vercel Dashboard → Domains

---

## AWS Free Tier Compliance

- **Lambda:** 1M free requests/month, 400K GB-seconds
- **API Gateway:** 1M free calls/month (12 months)
- **DynamoDB:** 25 GB storage, 25 RCU/WCU provisioned
- **CloudFront:** 50 GB data transfer (12 months)
- **Total estimated cost:** $0–2/month for hackathon-scale usage

---

## Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `canvas` | `#FAFAF9` | Page background |
| `primary` | `#047857` | Primary actions, evergreen |
| `accent` | `#F97316` | Destructive/urgent, terracotta |
| `winter` | `#E0F2FE` → `#075985` | Cool winter blues |
| `frost` | `#F8FAFC` → `#64748B` | Neutral grays |

### Typography
- **Headings:** Fraunces (semibold, tracking-tight)
- **UI:** DM Sans (400/500/600/700)
- **Numbers:** JetBrains Mono (tabular-nums)

### Animations
- `animate-float` / `animate-float-slow` / `animate-float-slower` — gentle vertical drift
- `animate-shimmer` — progress bar sweep
- `animate-pulse-soft` — subtle breathing
- All disabled via `@media (prefers-reduced-motion: reduce)`

---

## Scripts

```bash
# Frontend
npm run dev          # Dev server
npm run build        # Production build
npm run preview      # Preview build

# Backend
npm run deploy       # SAM deploy
npm run seed         # Seed demo data
npm run create-tables # Create DynamoDB tables
```

---

## License

MIT — Built for AWS Winter Hacks 2026