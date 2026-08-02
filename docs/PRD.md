# Product Requirements Document (PRD)

## Clinica Veterinară Familiei — Landing Page

| Field | Value |
|---|---|
| **Project** | Vet Clinic Landing Page |
| **Version** | 1.0 |
| **Date** | August 1, 2026 |
| **Status** | In Development |
| **Stack** | Next.js 15, Tailwind CSS 4, Resend, Vercel |

---

## 1. Overview

Build a single-page marketing website for a family veterinary clinic located in Bucharest, Romania. The site should convey professionalism and warmth, showcase services with transparent pricing, and make it easy for pet owners to request an appointment or call the clinic directly.

### Goals

- Present the clinic as a trustworthy, elegant family vet practice
- Drive appointment requests via form and phone calls
- Provide clear service and pricing information
- Enable easy deployment via GitHub + Vercel

### Non-Goals (v1)

- Online payment processing
- Patient portal / medical records
- Multi-language support (Romanian only for v1)
- CMS / admin dashboard

---

## 2. Target Audience

- Pet owners in Bucharest seeking routine or emergency veterinary care
- Families looking for a warm, professional clinic environment
- Mobile users who want to call or book quickly

---

## 3. Design Requirements

### 3.1 Brand & Visual Identity

| Requirement | Detail | Status |
|---|---|---|
| Color palette | Navy blue (#102a43 – #0a1929) and white | ✅ Done |
| Typography | Serif headings (elegant), sans-serif body (readable) | ✅ Done |
| Logo | Text-based: "Clinica Veterinară" + "Familiei · București" | ✅ Done |
| Tone | Professional, elegant, warm | ✅ Done |
| Imagery | Photos from `assets/images/vet` | ✅ Done |

### 3.2 Layout Sections

| Section | ID | Description | Status |
|---|---|---|---|
| Top Bar | — | Social media links, phone, address | ✅ Done |
| Header / Nav | — | Text logo, scroll-to-section menu, mobile hamburger | ✅ Done |
| Hero | `#hero` | Headline, CTA buttons, appointment form | ✅ Done |
| Services & Prices | `#services` | 6 service cards with images and pricing | ✅ Done |
| Testimonials | `#testimonials` | 5 client reviews with portrait photos | ✅ Done |
| Contact / Map | `#contact` | Address details, hours, embedded Google Map | ✅ Done |
| Footer | — | Logo, copyright | ✅ Done |
| Sticky Call Bar | — | Fixed bottom bar: "Sună pentru a face o programare" + phone | ✅ Done |

---

## 4. Functional Requirements

### 4.1 Navigation

| Requirement | Status |
|---|---|
| Menu links scroll smoothly to corresponding sections | ✅ Done |
| Mobile-responsive hamburger menu | ✅ Done |
| "Programează-te" CTA scrolls to hero form | ✅ Done |

### 4.2 Appointment Form (Hero)

| Field | Type | Required | Status |
|---|---|---|---|
| Nume complet | text | Yes | ✅ Done |
| Telefon | tel | Yes | ✅ Done |
| Email | email | Yes | ✅ Done |
| Numele animalului | text | Yes | ✅ Done |
| Specia animalului | select | Yes | ✅ Done |
| Mesaj | textarea | No | ✅ Done |
| Trimite cererea | submit button | — | ✅ Done |

**Form behavior:**
- POST to `/api/appointment`
- Send email via Resend to clinic inbox
- Show success/error feedback inline
- Disable button while submitting

| Requirement | Status |
|---|---|
| Server-side validation | ✅ Done |
| Resend email integration | ✅ Done |
| Error handling (missing API key, invalid data) | ✅ Done |

### 4.3 Contact Information

| Data Point | Value | Status |
|---|---|---|
| Phone | 0720.123.123 | ✅ Done |
| Address | Strada Maria Rosetti 26A, București 020487 | ✅ Done |
| Map embed | Google Maps iframe | ✅ Done |
| Hours | Mon–Fri 09–19, Sat 09–14 | ✅ Done |

### 4.4 Sticky Call Bar

| Requirement | Status |
|---|---|
| Fixed to bottom of viewport | ✅ Done |
| Message: "Sună pentru a face o programare" | ✅ Done |
| Clickable phone number: 0720.123.123 | ✅ Done |
| Visible on all pages/sections | ✅ Done |

---

## 5. Services & Pricing (Content)

| Service | Price (RON) | Status |
|---|---|---|
| Consultație generală | 150 | ✅ Done |
| Vaccinare & deparazitare | 80 – 200 | ✅ Done |
| Chirurgie | de la 400 | ✅ Done |
| Stomatologie | 200 – 500 | ✅ Done |
| Analize de laborator | 50 – 300 | ✅ Done |
| Internare & monitorizare | 150 / zi | ✅ Done |

---

## 6. Technical Requirements

### 6.1 Stack

| Technology | Purpose | Status |
|---|---|---|
| Next.js 15 (App Router) | Framework | ✅ Done |
| TypeScript | Type safety | ✅ Done |
| Tailwind CSS 4 | Styling | ✅ Done |
| Resend | Appointment form emails | ✅ Done |
| Vercel | Hosting (planned) | ⬜ Pending deploy |

### 6.2 Environment Variables

| Variable | Required | Status |
|---|---|---|
| `RESEND_API_KEY` | Yes (production) | ⬜ User must configure |
| `APPOINTMENT_TO_EMAIL` | Yes (production) | ⬜ User must configure |
| `RESEND_FROM_EMAIL` | Yes (production) | ⬜ User must configure |

### 6.3 API Routes

| Route | Method | Purpose | Status |
|---|---|---|---|
| `/api/appointment` | POST | Send appointment email via Resend | ✅ Done |

### 6.4 Performance & SEO

| Requirement | Status |
|---|---|
| Next.js Image optimization for photos | ✅ Done |
| Semantic HTML (sections, headings, labels) | ✅ Done |
| Meta title & description | ✅ Done |
| Mobile-first responsive design | ✅ Done |
| Lazy-loaded map iframe | ✅ Done |

---

## 7. Deployment Plan

### Phase 1 — Local Development ✅

- [x] Scaffold Next.js project
- [x] Build all UI sections
- [x] Integrate Resend API route
- [x] Copy images to `public/images`

### Phase 2 — GitHub ⬜

- [ ] Initialize git repository
- [ ] Push to GitHub remote
- [ ] Verify `.env` is in `.gitignore`

### Phase 3 — Vercel ⬜

- [ ] Import GitHub repo in Vercel
- [ ] Configure environment variables
- [ ] Verify Resend domain/sender
- [ ] Deploy and smoke-test form + map

---

## 8. Acceptance Criteria

- [x] Page loads with navy/white elegant design
- [x] Top bar shows social icons, phone, address
- [x] Navigation scrolls to hero, services, testimonials, contact
- [x] Hero form collects all 6 fields and submits via API
- [x] Services section shows 6 cards with images and prices
- [x] Testimonials section shows 5 reviews with photos
- [x] Map displays correct Bucharest address
- [x] Sticky bottom bar shows phone and call-to-action message
- [x] Text-based logo in header
- [x] Responsive on mobile and desktop
- [ ] Form sends email successfully in production (requires Resend config)
- [ ] Deployed and accessible on Vercel

---

## 9. Future Enhancements (Backlog)

| Priority | Feature |
|---|---|
| P2 | Replace placeholder social media URLs with real profiles |
| P2 | Add Google Analytics / privacy-compliant tracking |
| P2 | Romanian/English language toggle |
| P3 | Blog section for pet care tips |
| P3 | Online appointment calendar with availability |
| P3 | WhatsApp chat widget |

---

## 10. File Inventory

```
docs/PRD.md                          ← This document
src/app/page.tsx                     ← Main landing page
src/app/layout.tsx                   ← Root layout + metadata
src/app/globals.css                  ← Tailwind theme (navy palette)
src/app/api/appointment/route.ts     ← Resend email handler
src/components/TopBar.tsx
src/components/Header.tsx
src/components/Logo.tsx
src/components/Hero.tsx
src/components/AppointmentForm.tsx
src/components/Services.tsx
src/components/Testimonials.tsx
src/components/Contact.tsx
src/components/Footer.tsx
src/components/StickyCallBar.tsx
src/components/SocialIcon.tsx
src/lib/constants.ts                 ← Clinic data, services, testimonials
public/images/vet/                   ← 7 clinic photos
public/images/testimonials/          ← 5 portrait photos
.env.example                         ← Environment variable template
```

---

*Last updated: August 1, 2026*
