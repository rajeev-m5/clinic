# Mana Clinics — Dr. Abhinay Chepuri (PRD)

## Original Problem Statement
Build a professional, modern multi-page clinic landing site for Dr. Abhinay Chepuri (Mana Clinics, LB Nagar, Hyderabad), Consultant Physician & Diabetologist with 12+ years experience. Pages: Home, About, Services, Book Appointment, Contact. Static frontend; appointment form opens WhatsApp with a pre-filled message.

## Architecture
- **Frontend only** (React + Tailwind + framer-motion + lucide-react + react-router-dom v7). No backend API calls.
- Files:
  - `src/App.js` – Router with 5 routes inside `<Layout>`
  - `src/components/{Layout, Navbar, Footer, WhatsAppFloat, BackToTop, SectionHeader}.jsx`
  - `src/pages/{Home, About, Services, BookAppointment, Contact}.jsx`
  - `src/lib/clinicData.js` – central data (CLINIC, SERVICES x10, TESTIMONIALS, TRUST_BADGES, WHY_CHOOSE_US, `buildWhatsAppLink`)
  - `public/favicon.svg` – medical cross
  - `public/index.html` – SEO meta + Poppins/Inter google fonts
  - `tailwind.config.js` – brand color tokens (`brand.primary #0077B6`, `brand.secondary #90E0EF`, `brand.accent #52B788`)

## User Personas
- **Local patient** (LB Nagar / Hyderabad) searching for a diabetologist or general physician.
- **Family member** booking an appointment for a parent.
- **Returning patient** needing clinic phone / directions / hours.

## Core Requirements (static)
- Sticky nav with active-link highlight (5 routes)
- Hero with "Trusted Care, Healthier Lives" + Book CTA + doctor image
- Trust badges row (12+ Yrs, 1000+ Patients, DNB, ₹400+)
- Services overview (top 6 on Home, all 10 on /services)
- About bio + credentials + photo
- Booking form → WhatsApp redirect (+91 97005 72944)
- Contact: address, phone, email, Google Map iframe (17.3598714, 78.5612518), Get Directions
- Floating WhatsApp button + Back-to-top
- Footer with quick links, contact info, "© 2025 Dr. Abhinay Chepuri" copyright
- Mobile-responsive, smooth scroll animations (framer-motion)
- SEO titles + meta description + favicon

## What's Implemented (2025-12)
- All 5 pages with full design and content (Mana Clinics branding, ₹400 fee, LB Nagar address, Seasons Hospital secondary location)
- WhatsApp link builder (`https://wa.me/919700572944?text=...`) used by floating button, contact page button, and appointment form submission
- Form client-side validation with per-field errors
- BackToTop repositioned to `bottom-24 right-6` (above WhatsApp float) to avoid preview-badge overlap
- Testing: 102/103 frontend assertions passed; only LOW issue was the preview-env overlap (now fixed)

## Prioritised Backlog
- **P1**: Real doctor photo (user will provide), real email address, optional contact phone in footer if different from WhatsApp
- **P2**: Add a "Latest Blog / Health Tips" section for SEO; add appointment confirmation page; add appointment slot selector with actual booked-slot blocking
- **P2**: Add testimonials with real patient names (with consent) + photos
- **P3**: Add WhatsApp click-to-chat analytics; add Open Graph image
- **P3**: Convert favicon.svg to multi-resolution favicon.ico; add /sitemap.xml and /robots.txt
