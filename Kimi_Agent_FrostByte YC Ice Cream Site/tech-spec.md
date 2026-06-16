# FrostByte - Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| next | ^15 | Framework with App Router |
| react | ^19 | UI library |
| react-dom | ^19 | React DOM renderer |
| typescript | ^5 | Type safety |
| @types/react | ^19 | React types |
| @types/react-dom | ^19 | React DOM types |
| tailwindcss | ^4 | Utility CSS |
| @tailwindcss/postcss | ^4 | PostCSS integration for Tailwind |
| framer-motion | ^12 | Animations, scroll reveals, hero entrance |
| lucide-react | ^0.468 | Icons (60+ line icons needed) |
| clsx | ^2 | Conditional class merging |
| tailwind-merge | ^2 | Tailwind class deduplication |

No shadcn/ui - the design is fully custom with IBM Carbon-inspired styling. All components are bespoke.

---

## Component Inventory

### Layout

| Component | File | Notes |
|-----------|------|-------|
| Header | `app/sections/Header.tsx` | Fixed nav, theme toggle, mobile menu, cart button. Complex interactions - custom. |
| Footer | `app/sections/Footer.tsx` | 4-column link grid, decorative watermark, social icons. Custom. |
| ThemeProvider | `app/components/ThemeProvider.tsx` | Context + localStorage + system preference detection. Custom. |
| CartProvider | `app/components/CartProvider.tsx` | Cart state context (add/remove/update quantity). Custom. |
| CartSidebar | `app/components/CartSidebar.tsx` | Right sidebar (desktop) / bottom sheet (mobile). Custom. |
| MobileMenu | `app/components/MobileMenu.tsx` | Hamburger menu overlay with slide animation. Custom. |

### Sections

| Component | File | Notes |
|-----------|------|-------|
| HeroSection | `app/sections/HeroSection.tsx` | Two-column layout, trust badge, headline, stats bar. Custom. |
| YCBannerSection | `app/sections/YCBannerSection.tsx` | Simple centered banner with green background. Custom. |
| ProductsSection | `app/sections/ProductsSection.tsx` | Product carousel with navigation arrows. Custom. |
| FlavorsSection | `app/sections/FlavorsSection.tsx` | 3-column flavor card grid. Custom. |
| BenefitsSection | `app/sections/BenefitsSection.tsx` | Animated counters + 2x2 benefit card grid. Custom. |
| SustainabilitySection | `app/sections/SustainabilitySection.tsx` | Feature image with overlay + stats row. Custom. |
| TestimonialsSection | `app/sections/TestimonialsSection.tsx` | Testimonial carousel with dots navigation. Custom. |
| ContactSection | `app/sections/ContactSection.tsx` | Two-column: newsletter form + info/CTAs. Custom. |

### Reusable Components

| Component | File | Used By | Notes |
|-----------|------|---------|-------|
| Button | `app/components/Button.tsx` | Header, Hero, YC Banner, Contact, Footer | 4 variants: primary, secondary, outline, small. Pill shape (rounded-full). |
| ProductCard | `app/components/ProductCard.tsx` | ProductsSection | Image, name, description, nutritional badges, price, add-to-cart. Hover lift. |
| FlavorCard | `app/components/FlavorCard.tsx` | FlavorsSection | Image background with gradient overlay, hover scale+"Try Now". |
| BenefitCard | `app/components/BenefitCard.tsx` | BenefitsSection | Icon, title, description. Hover lift. |
| TestimonialCard | `app/components/TestimonialCard.tsx` | TestimonialsSection | Stars, quote, customer photo+name+location. |
| SectionTitle | `app/components/SectionTitle.tsx` | Products, Flavors, Benefits, Testimonials | Headline + optional subtext, centered or left-aligned. |
| Carousel | `app/components/Carousel.tsx` | ProductsSection, TestimonialsSection | Horizontal scroll with snap, prev/next buttons, dot indicators. Generic wrapper. |
| AnimatedCounter | `app/components/AnimatedCounter.tsx` | BenefitsSection | Count-up from 0 on scroll into view. IntersectionObserver + rAF. |

### Hooks

| Hook | File | Purpose |
|------|------|---------|
| useScrollHeader | `app/hooks/useScrollHeader.ts` | Track scroll position (>100px) for header background/blur. |
| useInView | `app/hooks/useInView.ts` | IntersectionObserver wrapper for triggering scroll animations and counters. |

---

## Animation Implementation Plan

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Hero staggered entrance (badge → headline → sub → CTAs → stats → image) | Framer Motion | `motion.div` with `initial`/`animate`, staggered `delay` (100ms increments), `translateY` + `opacity` | Medium |
| Hero image scale-in | Framer Motion | `motion.div` with `scale: 0.95 → 1`, longer duration (800ms) | Low |
| Header scroll background change | CSS + hook | `useScrollHeader` toggles class at 100px threshold. CSS transition on background/border. `backdrop-filter: blur(10px)` | Low |
| Section scroll reveal (all sections) | Framer Motion | Reusable `whileInView` pattern: `translateY(30px) → 0`, `opacity: 0 → 1`, `viewport: { once: true }` | Low |
| Product cards stagger reveal | Framer Motion | Parent `motion.div` with `staggerChildren: 0.1`, children `motion.div` with `translateX(40px) → 0` | Medium |
| Flavor cards stagger reveal | Framer Motion | `staggerChildren: 0.1` on container, `scale: 0.95 → 1` + `opacity` on cards | Low |
| Benefit cards stagger reveal | Framer Motion | `staggerChildren: 0.15`, `translateY(20px) → 0` + `opacity` | Low |
| Stats animated counters | Custom hook + rAF | `useInView` triggers `requestAnimationFrame` loop counting from 0 to target over 1500ms, `stagger: 200ms` between counters. easeOut timing function | Medium |
| Carousel scroll navigation | Native + JS | `scrollTo` with `behavior: 'smooth'` on container ref. Scroll-snap CSS for snap points. Arrow buttons calculate scroll distance per card | Medium |
| Testimonial carousel | Same Carousel | Reuses generic Carousel component. Dot indicators track active index via scroll position listener | Medium |
| Theme toggle icon rotation | Framer Motion | `motion.div` with `rotate: 180` on theme change, `duration: 0.3` | Low |
| Theme color transition | CSS | Global CSS `transition: background-color 0.3s ease, color 0.3s ease` on themed elements | Low |
| Card hover lift | CSS | `hover:translate-y-[-4px]` with `transition: transform 0.3s ease` | Low |
| Flavor card hover scale | CSS | `group-hover:scale-105` on image, `overflow-hidden` on card container | Low |
| Mobile menu open/close | Framer Motion | `AnimatePresence` + `motion.div` with `height: 0 → auto` or `translateY(-100%) → 0`, backdrop fade | Medium |
| Cart sidebar open/close | Framer Motion | `AnimatePresence` + `motion.div` with `translateX(100%) → 0` (desktop) / `translateY(100%) → 0` (mobile) | Medium |
| Cart badge pulse | CSS | `keyframes` pulse animation triggered on add-to-cart | Low |
| Add-to-cart button feedback | React state | Button text swaps to "Added!" for 1.5s via `setTimeout`, then reverts | Low |
| Footer decorative text fade | Framer Motion | `whileInView` opacity fade on columns | Low |
| Smooth scroll navigation | Native CSS | `scroll-behavior: smooth` on html. Offset handled by scroll-padding-top equal to header height | Low |
| Contact section dual slide | Framer Motion | Left column `translateX(-20px) → 0`, right column `translateX(20px) → 0` with delay | Low |

---

## State & Logic Plan

### Theme Management

`ThemeProvider` wraps the app. Uses React Context with:
- State: `'light' | 'dark'`
- On mount: reads `localStorage` preference, falls back to `window.matchMedia('(prefers-color-scheme: dark)')`
- On toggle: updates state + writes to `localStorage`
- Applies `data-theme` attribute on `<html>` for CSS selectors
- All themed colors use Tailwind `dark:` variants based on the attribute

### Cart Management

`CartProvider` wraps the app. Context shape:
```typescript
interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}
interface CartContext {
  items: CartItem[];
  addItem: (product: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  totalItems: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}
```
- `addItem`: increments quantity if product exists, else adds new
- `totalItems`: derived from sum of quantities (shown in header badge)
- Cart is client-only (no persistence required for this scope)

### Carousel Logic

Generic `Carousel` component:
- Ref to scroll container
- `scrollPrev`/`scrollNext`: calculate card width + gap, `scrollBy` with smooth behavior
- Dot indicators: track `scrollLeft` position, divide by card width to get active index
- Uses `onScroll` listener to update active dot
- Props: `children`, `visibleCount` (responsive via media query or prop)
- Scroll-snap CSS: `scroll-snap-type: x mandatory`, cards `scroll-snap-align: start`

### Animated Counter Logic

`AnimatedCounter` component:
- `useInView` to detect when visible
- On visible: `requestAnimationFrame` loop from 0 to `target` over `duration` (1500ms)
- Easing: easeOut (deceleration curve)
- Cleanup: cancel rAF on unmount
- Handles prefix/suffix (e.g., "< ", "g", "%")
- `useRef` for animation state to avoid re-renders

### Header Scroll Hook

`useScrollHeader`:
- `useEffect` with scroll listener
- Threshold: 100px
- Returns `{ isScrolled: boolean }`
- Header applies glassmorphism when scrolled

---

## Other Key Decisions

### App Router with Single Page

All sections live in `app/page.tsx` as a single long-scroll page. No routing needed. Navigation links use `scrollIntoView` to section IDs.

### Image Strategy

- All product/flavor/customer images use Next.js `<Image>` with `priority` on hero images, `loading="lazy"` on below-fold
- `sizes` prop optimized for responsive breakpoints
- All images stored in `public/images/`

### Font Loading

Inter loaded via `next/font/google` for automatic optimization and font-display: swap.

### No External UI Library

The design requires fully custom styling (pill buttons, specific card designs, glassmorphism header). shadcn components would need excessive override. All components built from scratch with Tailwind.

### Data Files

Product, flavor, testimonial, and benefits data stored as typed constants in `app/data/` to keep components clean and data-driven.
