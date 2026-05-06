# A.S. Creative House Website

Production-ready multi-page Next.js website for **A.S. Creative House** (Phygital Growth Agency).

## Stack

- Next.js (App Router)
- React
- Tailwind CSS
- API Route for lead capture (`/api/lead`)

## Pages

- `/` Home
- `/services`
- `/about`
- `/case-studies`
- `/pricing`
- `/contact`

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
copy .env.example .env.local
```

3. Run development server:

```bash
npm run dev
```

4. Open:

```text
http://localhost:3000
```

## Production Build

```bash
npm run build
npm run start
```

If PowerShell execution policy blocks `npm`, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Environment Variables

`NEXT_PUBLIC_SITE_URL`  
Public base URL for sitemap/robots and metadata.

`NEXT_PUBLIC_GA4_ID`  
Google Analytics 4 measurement ID (example: `G-XXXXXXXXXX`).

`NEXT_PUBLIC_HOTJAR_ID`  
Hotjar site ID.

`NEXT_PUBLIC_HOTJAR_VERSION`  
Hotjar script version (default: `6`).

`WHATSAPP_API_ENDPOINT`  
Endpoint for server-side lead forwarding.

`WHATSAPP_API_TOKEN`  
Bearer token for WhatsApp Business API integration.

## Lead API

Endpoint: `POST /api/lead`

Expected payload:

```json
{
  "name": "John Doe",
  "phone": "+919999999999",
  "businessType": "Restaurant / Cafe",
  "source": "Homepage Lead Magnet"
}
```

The route includes basic validation and optional forwarding to WhatsApp API when env variables are configured.
