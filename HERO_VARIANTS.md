# Hero Section Variants - Salvis Insurance Landing

This project includes **3 professional hero variants** designed following UX best practices and optimized for conversion.

## Available Variants

### Variant A: Split Layout with Mini-Form (DEFAULT)
**File:** `components/hero-variant-a.tsx`

**Layout:**
- Desktop: 2-column split (content left, mini-form right)
- Mobile: Single column (content → form → CTAs)

**Features:**
- Mini-form with 3 fields: Insurance type, Phone/WhatsApp, City
- Immediate lead capture above the fold
- Form submits and scrolls to full quote form
- Best for: Maximum conversion focus

**Microcopy:**
- H1: "Tu seguro ideal, en minutos"
- Sub: "Comparamos las mejores opciones de múltiples aseguradoras para que encuentres la cobertura perfecta al mejor precio"

---

### Variant B: Full-Bleed with Pattern
**File:** `components/hero-variant-b.tsx`

**Layout:**
- Centered content, full-width
- Radial gradient background
- Icon pattern overlay (lock + hand from logo at 8% opacity)

**Features:**
- Clean, focused messaging
- No form distraction - pure CTA focus
- Subtle brand pattern reinforcement
- Best for: Brand awareness, simplicity

**Microcopy:**
- H1: "Cotizá hoy. Elegí tranquilo."
- Sub: "10 años conectando clientes con las coberturas más convenientes"

---

### Variant C: Testimonial Hero
**File:** `components/hero-variant-c.tsx`

**Layout:**
- Desktop: 2-column split (content left, testimonial card right)
- Mobile: Single column (content → testimonial → CTAs)

**Features:**
- Social proof card with 5-star rating
- Real testimonial with client photo placeholder
- Insurance company badge
- Best for: Trust-building, social proof emphasis

**Microcopy:**
- H1: "Asegurate mejor, pagando menos"
- Sub: "+20 compañías y asesoramiento humano por WhatsApp"

---

## How to Switch Variants

Edit `app/page.tsx`:

\`\`\`tsx
// Current (Variant A):
import { HeroVariantA } from "@/components/hero-variant-a"
<HeroVariantA />

// To use Variant B:
import { HeroVariantB } from "@/components/hero-variant-b"
<HeroVariantB />

// To use Variant C:
import { HeroVariantC } from "@/components/hero-variant-c"
<HeroVariantC />
\`\`\`

---

## Alternative Microcopy Options (for A/B Testing)

All variants can use these alternative headlines:

**Option 1 (Current):**
- H1: "Tu seguro ideal, en minutos"
- Sub: "Comparamos múltiples aseguradoras para darte la mejor opción al mejor precio"

**Option 2:**
- H1: "Cotizá hoy. Elegí tranquilo."
- Sub: "10 años conectando clientes con las coberturas más convenientes"

**Option 3:**
- H1: "Asegurate mejor, pagando menos"
- Sub: "+20 compañías y asesoramiento humano por WhatsApp"

**Option 4:**
- H1: "La manera simple de cotizar seguros"
- Sub: "Enviá tus datos y recibí propuestas claras sin compromiso"

---

## Technical Specifications

### Performance Optimization
- **LCP Target:** < 2.5s
- Logo image uses `fetchpriority="high"` and `priority` prop
- No lazy loading on above-the-fold images
- Defined width/height to prevent CLS

### Accessibility (WCAG AA)
- Minimum 44px hit area for all buttons
- Contrast ratio ≥ 4.5:1 (white text on #003B55 background)
- Focus visible outlines on all interactive elements
- Semantic HTML structure
- Proper ARIA labels

### Responsive Typography
- H1: `clamp(34px, 6.5vw, 56px)`
- Subcopy: `clamp(16px, 2.2vw, 20px)`
- Max paragraph width: 60ch for readability

### Mobile-First Design
- Height: 70-80vh mobile, 78-90vh desktop
- Vertical centering with flexbox
- Compact spacing on mobile
- CTAs always visible above fold

### Analytics Events (GA4)
- `view_hero` - Hero section viewed
- `click_cta_hero` - Primary CTA clicked
- `click_whatsapp_hero` - WhatsApp CTA clicked

---

## Design Decisions

### Why These Variants?

**Variant A (Mini-Form):**
- Reduces friction by capturing minimal info immediately
- Qualifies leads before full form
- Higher conversion rate for motivated visitors

**Variant B (Pattern):**
- Eliminates distractions
- Reinforces brand identity through subtle pattern
- Best for traffic that needs education first

**Variant C (Testimonial):**
- Addresses trust concerns immediately
- Social proof above the fold
- Best for skeptical or comparison-shopping visitors

### Why No Carousel?
Following usability research (Nielsen Norman Group, Yale Usability), carousels in hero sections have:
- Low interaction rates (1-2% click-through)
- Banner blindness effect
- Slower load times
- Competing messages reduce clarity

Instead, we use static visuals with a single, clear message and CTA.

---

## Recommended A/B Testing Strategy

1. **Week 1-2:** Run Variant A (mini-form) as control
2. **Week 3-4:** Test Variant C (testimonial) vs. A
3. **Week 5-6:** Test Variant B (pattern) vs. winner
4. **Ongoing:** Test microcopy variations on winning variant

Track: Conversion rate, bounce rate, time on page, form completion rate.
