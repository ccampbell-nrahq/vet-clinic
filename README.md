# Clinica Veterinară Familiei — Landing Page

Landing page for a family veterinary clinic in Bucharest, built with Next.js 15, Tailwind CSS 4, and Resend for appointment form emails.

## Features

- Navy blue & white professional design
- Hero section with appointment booking form
- Services & pricing showcase
- Client testimonials
- Embedded Google Maps (Strada Maria Rosetti 26A, București)
- Sticky call-to-action bar
- Top bar with social links, phone, and address
- Smooth-scroll navigation
- Resend-powered email notifications for appointments

## Getting Started

### Prerequisites

- Node.js 18+
- A [Resend](https://resend.com) account and API key

### Setup

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Resend credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Your Resend API key |
| `APPOINTMENT_TO_EMAIL` | Email that receives appointment requests |
| `RESEND_FROM_EMAIL` | Verified sender address in Resend |

## Deploy to Vercel

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add the environment variables from `.env.example`
4. Deploy

## Project Structure

```
src/
├── app/
│   ├── api/appointment/   # Resend email API route
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/            # UI components
└── lib/constants.ts     # Clinic data, services, testimonials
public/
└── images/              # Vet & testimonial photos
docs/
└── PRD.md               # Product Requirements Document
```

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 4
- **Email:** Resend
- **Deployment:** Vercel
