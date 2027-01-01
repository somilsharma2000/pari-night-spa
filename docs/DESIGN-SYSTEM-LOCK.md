# Pari Hotel and Spa — Design System Lock (1 Jan 2027)
Scratch-rebuild planning se nikla lock. Naya design kaam iske bahar nahi jayega; badlav ho to pehle ye file badlo, reason ke saath.

## Tokens
- Espresso #100d0a · Ivory #f3ead9 · Brass #c2a15c flat (gradient/gloss nahi) · WhatsApp deep green #0b3d2e, safed text (12.2:1)
- Type: Cormorant Garamond heading, Inter body. Ek dominant hero headline; psychological line subline mein.
- Button: pill, 50px standard / 54px hero / 44px header. Hierarchy: WhatsApp green, Call gold, secondary outline.
- Radius: card 12px, photo placement-specific crop — chehra kata = fail (phone 390 + laptop 1280 dono).
- Motion: halka reveal, slideshow fade-out pehle phir fade-in (ghost double-image kabhi nahi), reduced-motion respect.

## Banned AI tells
Eyebrow label har section, glow, glossy gradient, shine sweep, ek jaise card trio, jhootha star/discount/scarcity, illustrative label photo par (disclosure footer/Terms mein).

## Conversion order
Hero price+3 button pehli screen → trust strip → spa price menu → hotel ₹1,499 → first-visit/reviews → gallery/FAQ/location/form/footer.
Locked: naam Pari Hotel and Spa, prices 999/999/999/1299/1999/2499/3499, room 1499, phone +91 7976942815.

## Known debt
global.css layered overrides (1357 line) — visual sahi hai, maintenance risk hai. Agla bada kaam ho to CSS ko inhi tokens par scratch likho, screenshot compare ke saath, backup tag pehle.
