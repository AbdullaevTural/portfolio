# DESIGN.md

## World
**Obsidian Editorial Luxury** — matte obsidian stage, warm champagne gold accent, editorial serif display, restrained glass and hairlines. Portfolio as a private study / dark editorial spread, not a neon tech demo or dashboard.

## Palette
- Background: `#08080A` (obsidian), raised `#111114`, glass `rgba(17, 17, 20, 0.58)` + blur 16px
- Foreground: `#F4F2ED` (alabaster), muted `#A39E93`, soft/metadata `#6E6A63`
- Accent: `#C9A86A` champagne / hover `#E2C48D` / deep `#A88B52`
- Hairlines: `rgba(255,255,255,0.08)` neutral · `rgba(201,168,106,0.28)` accent
- Ambient: `rgba(201,168,106,0.07)` radial glow only — no neon

## Typography
- Display: **Cormorant Garamond** — editorial headings, tracking `-0.02em`, line-height `0.95`–`1.1`
- Body / UI: **Plus Jakarta Sans** — light/regular/medium, leading-relaxed
- Labels / nav / metadata: **JetBrains Mono**, uppercase, tracking `0.2em`–`0.25em`

## Layout
- One-composition hero: left typography column (~52% desktop) over fixed WebGL with directional dark scrim
- Selected work as editorial list rows with hairline dividers (not card grids)
- Brand strip as quiet social proof on hairline lattice
- Case studies: minimal pages with champagne CTAs and soft panel media

## Components
- Navbar: transparent at top → `rgba(8,8,10,0.82)` + blur + bottom hairline on scroll
- CTAs: sharp `2px` corners, outline champagne primary (fill on hover), ghost hairline secondary
- Surfaces: `bg-white/[0.02]` + hairline; hover border shifts to champagne
- Tags: ultra-minimal chips, no bright icons or progress bars

## Motion
- Ease: `cubic-bezier(0.22, 1, 0.36, 1)`, hover/focus `300–500ms`
- Splash: centered BrandLogo + ring, breathe, then expand/fade reveal
- Scroll: soft `proximity` snap between sections; anchor scroll uses editorial easing (~1s)
- Section reveals: staggered `.reveal-item` (rise + blur + clip unveil); media slides from the side; hairline rules scale in
- **Signature:** fixed TresJS atmosphere (`SiteScene`) for the whole home scroll; Ready Player Me avatar in the hero looks at the cursor, then fades as champagne wireframe ambient takes over
- Skipped for `prefers-reduced-motion` / no WebGL / missing `public/models/avatar.glb` / light mobile devices (ambient or CSS falloff only)
- Work media slight scale on hover

## Anti-patterns avoided
- Purple AI gradients, cream+serif terracotta kit, pill CTAs, heavy drop shadows
- Emoji-as-icons, colorful skill progress bars, full-bleed WebGL as content host
