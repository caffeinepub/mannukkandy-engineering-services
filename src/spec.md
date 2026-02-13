# Specification

## Summary
**Goal:** Build a responsive English marketing website for “Mannukkandy Engineering Services” (Construction & Manpower Supply) with a professional industrial theme and a working contact inquiry flow with backend storage.

**Planned changes:**
- Create a multi-page (or clearly sectioned single-page) site with navigation: Home, About, Services, Projects, Contact, plus an internal Inquiries view.
- Implement Services content for Construction Services and Manpower Supply with short descriptions and consistent UI components/theme (non blue/purple primary palette).
- Add a Projects/Work section showing at least 3 sample project cards (title, optional location, short description, image).
- Add a Contact section with business details and a validated contact form (Name, Phone, Email, Message) with success confirmation/reset.
- Implement a single Motoko actor backend to store inquiries in stable storage and expose APIs to create and list inquiries (reverse-chronological).
- Build an Inquiries page/section that fetches and displays stored inquiries with empty/error states and retry.
- Add basic SEO/trust elements: page title/meta description, footer copyright, and a “Why choose us” highlights section.
- Add and reference generated static images from `frontend/public/assets/generated` (no backend image serving).

**User-visible outcome:** Visitors can browse company information (services and projects), submit a contact inquiry, and the team can view saved inquiries in an internal Inquiries page to confirm submissions are stored.
