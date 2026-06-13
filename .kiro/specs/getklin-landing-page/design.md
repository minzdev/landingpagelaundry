# Design Document: Getklin Laundry Express Landing Page

## Overview

This design describes a single-page static landing page for Getklin Laundry Express, a laundry service in Ciomas, Bogor. The page will be built as a static HTML/CSS/JS site — no framework, no backend, no build step. It is designed to load fast on 3G connections, be fully responsive, and drive conversions via WhatsApp CTA buttons.

The page targets local Indonesian customers searching for laundry services in the Ciomas area. All content is in Bahasa Indonesia.

### Key Design Decisions

1. **Vanilla HTML/CSS/JS** — No framework (React, Vue, etc.) needed. A single-page landing page with static content doesn't justify the bundle size or complexity. This also maximizes performance on slow connections (Requirement 9.1).
2. **Single HTML file with external CSS/JS** — One `index.html`, one `styles.css`, one `script.js`. Simple to deploy anywhere (Netlify, Vercel, shared hosting, GitHub Pages).
3. **CSS custom properties for theming** — Centralized color palette and spacing for consistency.
4. **System font stack** — Avoids web font loading delay, improving LCP. Falls back to clean sans-serif fonts available on most devices.
5. **No image dependencies for icons** — Use inline SVG or a lightweight icon approach (emoji or CSS-based) to avoid HTTP requests and improve load time.
6. **Google Maps embed via iframe** — Standard approach for location display, lazy-loaded to avoid blocking initial render.

## Architecture

### Site Structure

```
getklin-landing-page/
├── index.html          # Single HTML page with semantic structure
├── styles.css          # All styles, including responsive breakpoints
├── script.js           # Minimal JS: hamburger menu, smooth scroll
└── assets/
    └── images/         # Hero background, logo (if any), optimized
```

### Page Section Flow

```mermaid
graph TD
    A[Navigation Bar - sticky] --> B[Hero Section]
    B --> C[Layanan / Services Section]
    C --> D[Keunggulan / Business Highlights]
    D --> E[Testimoni / Testimonials]
    E --> F[Kontak & Lokasi / Contact & Location]
    F --> G[Footer]
    H[Floating WhatsApp Button - fixed position, always visible]
```

### Responsive Breakpoints

| Breakpoint | Target | Layout Changes |
|---|---|---|
| > 1024px | Desktop | Multi-column grids, full navbar links visible |
| 768px – 1024px | Tablet | 2-column grids, navbar links visible |
| < 768px | Mobile | Single column, hamburger menu, stacked cards |

## Components and Interfaces

### 1. Navigation Bar (`<nav>`)

- Sticky positioned at top (`position: sticky; top: 0`)
- Contains business name/logo on the left
- Navigation links on the right: Beranda, Layanan, Keunggulan, Testimoni, Kontak
- Mobile (< 768px): links hidden behind hamburger icon toggle
- Smooth scroll behavior via `scroll-behavior: smooth` on `<html>` and anchor links (`#layanan`, `#keunggulan`, etc.)
- Z-index above all other content
- Background with slight transparency/blur for modern look

### 2. Hero Section (`<section id="beranda">`)

- Full-width section with background color or subtle gradient
- Business name: "Getklin Laundry Express" as `<h1>`
- Tagline in Bahasa Indonesia
- Rating display: ⭐ 4.6/5 (71 ulasan)
- Primary CTA button: WhatsApp link (`https://wa.me/6282112997172`)
- CTA opens in new tab via `target="_blank" rel="noopener noreferrer"`

### 3. Services Section (`<section id="layanan">`)

- Section heading: "Layanan Kami"
- CSS Grid: 4 columns on desktop, 2 on tablet, 1 on mobile
- Service cards, each containing:
  - Icon (SVG or emoji)
  - Service name (`<h3>`)
  - Short description (`<p>`)
- Services: Cuci Lipat, Cuci Setrika, Cuci Express, Antar Jemput

### 4. Business Highlights Section (`<section id="keunggulan">`)

- Section heading: "Kenapa Pilih Getklin?"
- Grid layout: 4 columns desktop, 2 tablet, 1 mobile
- Highlight cards:
  - Bersih & Wangi — icon + description
  - Tepat Waktu — icon + description
  - Antar Jemput — icon + description
  - Promo Menarik — icon + description

### 5. Testimonials Section (`<section id="testimoni">`)

- Section heading: "Apa Kata Pelanggan Kami"
- Overall rating display: 4.6/5 from 71 reviews
- Minimum 3 testimonial cards with:
  - Customer initial/avatar placeholder
  - Review text
  - Star rating (visual stars)
- CSS Grid: 3 columns desktop, 2 tablet, 1 mobile

### 6. Contact & Location Section (`<section id="kontak">`)

- Section heading: "Hubungi Kami"
- Two-column layout (desktop): info left, map right
- Contact info:
  - Address: Jl. Raya Taman Pagelaran, Padasuka, Kec. Ciomas, Kabupaten Bogor, Jawa Barat 16610
  - Phone: `<a href="tel:+6282112997172">0821-1299-7172</a>`
  - Hours: Buka hingga pukul 20.00
  - Service area: Ciomas dan sekitarnya
- Google Maps embed: `<iframe>` with `loading="lazy"` attribute
- Mobile: stacks vertically (info on top, map below)

### 7. Floating WhatsApp Button

- Fixed position: bottom-right corner (`position: fixed; bottom: 24px; right: 24px`)
- Green circular button with WhatsApp icon (inline SVG)
- Links to `https://wa.me/6282112997172?text=Halo%20Getklin%2C%20saya%20ingin%20bertanya%20tentang%20layanan%20laundry`
- Opens in new tab
- Z-index above all content
- Subtle hover animation (scale)

### 8. Footer (`<footer>`)

- Business name + "Layanan Binatu"
- Quick links mirroring navbar (Beranda, Layanan, Keunggulan, Testimoni, Kontak)
- Copyright: © 2025 Getklin Laundry Express
- Dark background, light text

## Data Models

This is a static landing page with no dynamic data, database, or API. All content is hardcoded in HTML.

### Static Data Constants (embedded in HTML)

```
Business:
  name: "Getklin Laundry Express"
  address: "Jl. Raya Taman Pagelaran, Padasuka, Kec. Ciomas, Kabupaten Bogor, Jawa Barat 16610"
  phone: "0821-1299-7172"
  whatsappNumber: "6282112997172"
  hours: "Buka hingga pukul 20.00"
  serviceArea: "Ciomas dan sekitarnya"
  rating: 4.6
  totalReviews: 71
  category: "Layanan Binatu"

Services[]:
  - name, icon, description

Highlights[]:
  - name, icon, description

Testimonials[]:
  - name/initial, text, rating
```

No data models, serialization, or state management needed — this is purely presentational.


## Error Handling

Since this is a static landing page with no backend or dynamic data, error handling is minimal and focuses on graceful degradation:

### External Resource Failures

- **Google Maps iframe fails to load**: The contact section still displays full address text. The iframe has a fallback text inside it.
- **Images fail to load**: Use `alt` attributes on all images. Icons use inline SVG or emoji (no external dependency).
- **WhatsApp link on desktop without WhatsApp**: `wa.me` links fall back to WhatsApp Web in the browser — no special handling needed.

### JavaScript Disabled

- Smooth scroll: CSS `scroll-behavior: smooth` handles this without JS. Anchor links still work natively.
- Hamburger menu: If JS is disabled, mobile users can't toggle the menu. Mitigation: use a CSS-only fallback with `:target` or checkbox hack, or ensure nav links are accessible in the footer as an alternative.

### Browser Compatibility

- Target: modern browsers (Chrome, Firefox, Safari, Edge — last 2 versions)
- CSS Grid and `position: sticky` are well-supported. No polyfills needed.
- `loading="lazy"` on iframe: gracefully ignored by browsers that don't support it.

## Testing Strategy

### Why Property-Based Testing Does Not Apply

This feature is a static landing page with no business logic, data transformations, parsers, or serializers. All content is hardcoded HTML/CSS. There are no pure functions with varying input/output behavior. PBT is not appropriate for UI rendering and static content display.

### Recommended Testing Approach

#### 1. Manual Visual Testing

- Verify all sections render correctly across desktop (>1024px), tablet (768–1024px), and mobile (<768px)
- Verify sticky navbar behavior on scroll
- Verify hamburger menu opens/closes on mobile
- Verify smooth scroll to sections via nav links
- Verify WhatsApp links open correctly (hero CTA + floating button)
- Verify phone number is clickable on mobile
- Verify Google Maps embed loads and displays correct location

#### 2. HTML/CSS Validation

- Run HTML through W3C Validator — ensure no errors
- Validate semantic HTML structure: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` used correctly
- Verify all `id` attributes match navigation anchor links

#### 3. Accessibility Checks

- Run Lighthouse accessibility audit — target score > 90
- Verify all images have `alt` attributes
- Verify color contrast meets WCAG AA standards
- Verify keyboard navigation works (tab through links, Enter to activate)
- Verify `aria-label` on hamburger menu button and WhatsApp floating button

#### 4. Performance Testing

- Run Lighthouse performance audit
- Verify LCP < 3 seconds on simulated 3G (Chrome DevTools throttling)
- Verify no render-blocking resources
- Verify lazy loading on Google Maps iframe

#### 5. SEO Validation

- Verify `<title>` tag contains business name and location keywords
- Verify `<meta name="description">` is present and descriptive in Bahasa Indonesia
- Verify Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`) are present
- Verify semantic heading hierarchy (single `<h1>`, logical `<h2>`/`<h3>` structure)
- Run Lighthouse SEO audit — target score > 90

#### 6. Cross-Browser Testing

- Test on Chrome, Firefox, Safari, Edge (latest versions)
- Test on iOS Safari and Android Chrome for mobile-specific behavior
- Verify no layout shifts or broken elements

#### 7. Link Verification

- Verify all WhatsApp links use correct format: `https://wa.me/6282112997172`
- Verify floating button includes template message parameter
- Verify phone link uses `tel:+6282112997172`
- Verify all navigation anchor links point to correct section IDs
- Verify footer quick links work correctly
