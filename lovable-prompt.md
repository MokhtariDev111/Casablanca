## Lovable Prompt — Maison d'hôtes Casablanca

Build a single-page guest house website in French called **"Maison d'hôtes Casablanca"**.

### General Style
- Clean, elegant, rustic/nature aesthetic
- Fonts: serif heading font (like Playfair Display) + clean sans-serif for body (like Inter)
- Smooth scroll navigation, fade-in animations on scroll
- Fully responsive (mobile, tablet, desktop)
- Fixed transparent navbar that turns solid on scroll

### Theme Toggle (Light / Nature)
Add a toggle button in the navbar (sun/leaf icon) that switches between two modes:
- **Light mode (default):** White/cream background, warm brown text, gold accents, clean and airy feel
- **Nature mode:** Soft olive green and earthy green backgrounds, cream/white text, darker wood-brown accents, forest-inspired feel — NOT a dark mode, more like a warm green-toned theme

Use CSS variables for all colors so the toggle swaps the entire palette smoothly with a transition.

### Sections (in order)

#### 1. Hero / Landing
- **Full-screen video background** playing on loop, muted, autoplay (interior walkthrough video of the guest house)
- Semi-transparent dark overlay on the video for text readability
- Centered content:
  - Small uppercase label: "Bienvenue à"
  - Large heading: "Maison d'hôtes Casablanca"
  - Subtitle: "Un havre de paix au cœur de la ville. Découvrez le charme d'un séjour authentique."
  - CTA button: "Nous contacter" (scrolls to contact section)
- Scroll-down indicator (animated chevron) at the bottom
- On mobile: fall back to a static image poster if video is too heavy

#### 2. À Propos
- Section label: "Découvrir" + Title: "À propos de notre maison"
- Two-column layout: image on left, text on right
- Placeholder image area for a photo of the house
- Text: Brief welcoming description about the guest house (2 paragraphs placeholder)
- 4 small feature icons in a 2x2 grid below the text:
  - Cadre authentique
  - Sécurité assurée
  - Accueil 24/7
  - Service personnalisé

#### 3. Galerie
- Section label: "Explorer" + Title: "Notre Galerie"
- Masonry or bento-style photo grid (5-6 placeholder image slots)
- First image is larger (spans 2 columns)
- Hover effect: subtle zoom or overlay
- Optional: lightbox on click to view full-size

#### 4. Localisation
- Section label: "Nous trouver" + Title: "Localisation"
- Embedded Google Maps iframe (placeholder — I'll add the real embed code later)
- Below the map: address and phone displayed with icons

#### 5. Contact
- Section label: "Réserver" + Title: "Contactez-nous"
- Dark background section (brown-dark in light mode, deep green in nature mode)
- White text
- Contact methods displayed as icon circles:
  - Phone: +212 25942711 (clickable tel: link)
  - WhatsApp: link to wa.me/21225942711
- Social media icon links (circular buttons):
  - Facebook (placeholder link)
  - Instagram (placeholder link)

#### 6. Footer
- Minimal dark footer
- "© 2026 Maison d'hôtes Casablanca. Tous droits réservés."

### Technical Notes
- Use React + Tailwind CSS
- Store the theme preference in state (no localStorage needed for now)
- The video element should have: autoplay, muted, loop, playsinline attributes
- Add a poster attribute on the video tag for the fallback image
- All placeholder images should have a visible label like "Photo ici" so I know where to add my own
- Keep all social/map links as placeholder "#" — I'll replace them later
- Smooth scroll behavior on all anchor links
- Intersection Observer for scroll-triggered fade-in animations
