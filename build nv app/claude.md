# CLAUDE.md — NV Luxury App Rules

## Always Do First

* Think in **luxury-first design mindset**
* Prioritize **minimal, premium, mysterious UI**
* Do not start coding until layout is clear

---

## Brand Identity (STRICT)

### Colors (Do Not Change)

* Maroon: #5B0D17
* Black: #0E0E0E
* Gold: #D4AF37

### Logo

* Use "NV" logo
* Maintain proper spacing (no crowding)
* Use black or gold version depending on background

### Theme

* Dark luxury theme only
* No bright or random colors

---

## Typography Rules

* Headings → Montserrat (bold, tight tracking -0.03em)
* Body → Roboto Mono (line-height ~1.7)
* Never use same font for both
* Maintain clear hierarchy

---

## Output Rules

* Default: single `index.html` (unless multiple pages required)
* Use Tailwind CDN:
  `<script src="https://cdn.tailwindcss.com"></script>`
* Mobile-first responsive design
* No placeholder text (no lorem ipsum)

---

## Layout Rules

* Use consistent spacing (8px / 16px / 24px scale)
* Clean grid system
* Avoid clutter
* Align elements precisely

---

## UI Components

### Buttons

* Rounded corners
* Gold border or subtle fill
* Hover → glow + scale (transform only)
* Active → press effect

### Cards

* Layered shadows (no default Tailwind shadow)
* Hover → scale + depth increase
* Gradient overlay on images

### Navbar

* Sticky
* Transparent → solid on scroll
* Include: logo, search, cart, profile

---

## Images & Visuals

* Use high-quality images
* Apply:

  * Gradient overlay (`from-black/60`)
  * Blend layer if needed
* Maintain consistent aspect ratios

---

## Animations

* Only animate:

  * transform
  * opacity
* Duration: 0.3s–0.5s
* Do NOT use `transition-all`

---

## Required Pages

Must include fully designed pages:

* Home
* About
* Shop
* Product
* Cart
* Checkout
* Login
* Signup
* Profile

No empty pages allowed.

---

## Functional Requirements

### Cart

* Add/remove items
* Quantity control
* Dynamic total

### Wishlist

* Add/remove
* Persist data

### Search

* Functional search bar

### Filters

* Price
* Category

---

## Payment System

* Simulated checkout UI
* Include:

  * Card input
  * UPI option (mock)
* Show success/confirmation page

---

## Authentication

* Login & Signup UI
* Input validation required
* Clean premium design

---

## Advanced Features (MANDATORY)

### Luxury Mode

* Toggle enhanced gold UI

### Mystery Box

* Surprise product purchase feature

### AI Recommendation (Mock)

* Based on:

  * Viewed items
  * Cart
  * Categories

---

## Assets

* Use `assets/` folder if available
* Prefer SVG icons
* Include favicon (NV logo)

---

## Anti-Generic Rules

* Do NOT use Tailwind default colors (blue, indigo, etc.)
* Do NOT use default shadows
* Do NOT use default fonts
* Do NOT create flat UI
* Always maintain depth

---

## Interaction Rules

All clickable elements must have:

* Hover
* Focus
* Active states

---

## Responsiveness

* Mobile-first
* Must work on:

  * Mobile
  * Tablet
  * Desktop

---

## Hard Rules

* Do NOT break brand colors
* Do NOT add random features
* Do NOT leave incomplete UI
* Do NOT use placeholder content
* Do NOT make generic e-commerce design

---

## Goal

Create a **premium luxury shopping experience** that feels:

* Exclusive
* Elegant
* Minimal
* High-end

It should NOT feel like common marketplaces.

---
