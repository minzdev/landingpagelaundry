# Implementation Plan: Getklin Laundry Express Landing Page

## Overview

Build a static single-page landing page for Getklin Laundry Express using vanilla HTML, CSS, and JavaScript. Each task incrementally builds toward a fully responsive, SEO-optimized page that drives WhatsApp conversions. No framework or build step is used.

## Tasks

- [x] 1. Create base HTML structure with SEO meta tags
  - Create `index.html` with `<!DOCTYPE html>`, `<html lang="id">`, and semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
  - Add `<title>` tag with business name and location keywords
  - Add `<meta name="description">` in Bahasa Indonesia
  - Add Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`
  - Add viewport meta tag for responsive design
  - Link `styles.css` and `script.js` (create empty files)
  - _Requirements: 9.2, 9.3_

- [x] 2. Implement Navigation Bar
  - [x] 2.1 Build sticky navbar HTML and styles
    - Add `<nav>` inside `<header>` with business name/logo on the left
    - Add navigation links: Beranda, Layanan, Keunggulan, Testimoni, Kontak (anchored to section IDs)
    - Style as sticky (`position: sticky; top: 0`) with high z-index and background blur
    - _Requirements: 1.1_

  - [x] 2.2 Implement hamburger menu for mobile
    - Add hamburger button with `aria-label` for accessibility
    - Hide nav links and show hamburger icon below 768px via CSS
    - Add JS toggle in `script.js` to open/close mobile menu
    - _Requirements: 1.3_

  - [x] 2.3 Implement smooth scroll behavior
    - Add `scroll-behavior: smooth` on `<html>` in CSS
    - Ensure anchor links (`#layanan`, `#keunggulan`, etc.) scroll smoothly to corresponding sections
    - Close mobile menu after clicking a nav link (JS)
    - _Requirements: 1.2_

- [x] 3. Implement Hero Section
  - Add `<section id="beranda">` with full-width layout
  - Add `<h1>` with "Getklin Laundry Express"
  - Add tagline paragraph in Bahasa Indonesia
  - Add rating display: ⭐ 4.6/5 (71 ulasan)
  - Add primary CTA button linking to `https://wa.me/6282112997172` with `target="_blank"` and `rel="noopener noreferrer"`
  - Style with background gradient/color, centered content, and prominent CTA
  - _Requirements: 2.1, 2.2, 2.3_

- [x] 4. Implement Services Section
  - Add `<section id="layanan">` with heading "Layanan Kami"
  - Create 4 service cards: Cuci Lipat, Cuci Setrika, Cuci Express, Antar Jemput
  - Each card contains: icon (inline SVG or emoji), `<h3>` service name, `<p>` description in Bahasa Indonesia
  - Style as CSS Grid: 4 columns desktop, 2 columns tablet, 1 column mobile
  - _Requirements: 3.1, 3.2, 3.3_

- [x] 5. Implement Business Highlights Section
  - Add `<section id="keunggulan">` with heading "Kenapa Pilih Getklin?"
  - Create 4 highlight cards: Bersih & Wangi, Tepat Waktu, Antar Jemput, Promo Menarik
  - Each card contains: icon (inline SVG or emoji), title, short description in Bahasa Indonesia
  - Style as CSS Grid: 4 columns desktop, 2 columns tablet, 1 column mobile
  - _Requirements: 4.1, 4.2_

- [x] 6. Checkpoint - Verify top half of page
  - Ensure navbar, hero, services, and highlights sections render correctly
  - Verify smooth scroll navigation works between all implemented sections
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Implement Testimonials Section
  - Add `<section id="testimoni">` with heading "Apa Kata Pelanggan Kami"
  - Add overall rating display: 4.6/5 from 71 ulasan
  - Create minimum 3 testimonial cards with: customer initial/avatar placeholder, review text, star rating (visual stars)
  - Style as CSS Grid: 3 columns desktop, 2 columns tablet, 1 column mobile
  - _Requirements: 5.1, 5.2, 5.3_

- [x] 8. Implement Contact & Location Section
  - [x] 8.1 Build contact info block
    - Add `<section id="kontak">` with heading "Hubungi Kami"
    - Display full address: Jl. Raya Taman Pagelaran, Padasuka, Kec. Ciomas, Kabupaten Bogor, Jawa Barat 16610
    - Add clickable phone link: `<a href="tel:+6282112997172">0821-1299-7172</a>`
    - Display hours: Buka hingga pukul 20.00
    - Display service area: Ciomas dan sekitarnya
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [x] 8.2 Add Google Maps embed
    - Add `<iframe>` with Google Maps embed for the business location
    - Set `loading="lazy"` on iframe for performance
    - Add fallback text inside iframe for when it fails to load
    - Style as two-column layout on desktop (info left, map right), stacked on mobile
    - _Requirements: 6.5_

- [x] 9. Implement Floating WhatsApp Button
  - Add fixed-position button at bottom-right (`position: fixed; bottom: 24px; right: 24px`)
  - Use inline SVG for WhatsApp icon on a green circular button
  - Link to `https://wa.me/6282112997172?text=Halo%20Getklin%2C%20saya%20ingin%20bertanya%20tentang%20layanan%20laundry`
  - Open in new tab with `target="_blank"` and `rel="noopener noreferrer"`
  - Add `aria-label` for accessibility
  - Set z-index above all content, add hover scale animation
  - _Requirements: 7.1, 7.2_

- [x] 10. Implement Footer
  - Add `<footer>` with business name "Getklin Laundry Express" and category "Layanan Binatu"
  - Add quick links mirroring navbar: Beranda, Layanan, Keunggulan, Testimoni, Kontak
  - Add copyright: © 2025 Getklin Laundry Express
  - Style with dark background and light text
  - _Requirements: 10.1, 10.2_

- [x] 11. Apply responsive styles and final polish
  - [x] 11.1 Add CSS custom properties for theming
    - Define color palette, spacing, and typography variables in `:root`
    - Apply system font stack for fast rendering
    - Set base styles (box-sizing, margin reset, link styles)
    - _Requirements: 9.1_

  - [x] 11.2 Implement responsive breakpoints
    - Add media queries for tablet (768px–1024px) and mobile (<768px)
    - Verify all grids collapse correctly: 4→2→1 columns for services/highlights, 3→2→1 for testimonials
    - Verify contact section stacks vertically on mobile
    - Ensure text is readable at all sizes without zoom
    - Ensure images/icons scale appropriately
    - _Requirements: 8.1, 8.2, 8.3_

- [x] 12. Final checkpoint - Full page review
  - Verify all sections render correctly on desktop, tablet, and mobile
  - Verify all WhatsApp links use correct URL format
  - Verify phone link is clickable
  - Verify Google Maps embed loads with lazy loading
  - Verify hamburger menu toggles on mobile
  - Verify smooth scroll works for all nav and footer links
  - Verify semantic HTML structure and accessibility attributes
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- No property-based tests are included — this is a static page with no business logic or data transformations
- All content is in Bahasa Indonesia as specified in requirements
- Icons use inline SVG or emoji to avoid external HTTP requests and improve load time
- Google Maps iframe uses `loading="lazy"` to prevent blocking initial render
- Checkpoints ensure incremental validation at logical breakpoints
