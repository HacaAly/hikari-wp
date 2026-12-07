---
name: HIKADO — Hikari Karate Dojo
description: A match-day broadsheet for a karate dojo, printed in warm paper, sumi ink and a single spot of Japanese red.
colors:
  ink: "#101010"
  charcoal: "#1C1C1C"
  paper: "#F5F3EF"
  bone: "#FFFFFF"
  aka: "#C62828"
  aka-deep: "#9E1F1F"
  smoke: "#B3AFA8"
  ash: "#625F59"
  body-on-paper: "#4C4944"
  line-dark: "rgba(245, 243, 239, 0.16)"
  line-light: "rgba(16, 16, 16, 0.14)"
typography:
  display:
    fontFamily: "Bebas Neue, Arial Narrow, sans-serif"
    fontSize: "96px"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0.012em"
  section:
    fontFamily: "Bebas Neue, Arial Narrow, sans-serif"
    fontSize: "89.6px"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "0.012em"
  body:
    fontFamily: "Manrope, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, Helvetica Neue, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.18em"
  japanese:
    fontFamily: "Shippori Mincho, Noto Serif JP, serif"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0em"
rounded:
  none: "0px"
  seal: "2px"
  focus: "1px"
spacing:
  gutter: "clamp(1.25rem, 4.2vw, 4.5rem)"
  section-sm: "80px"
  section-md: "112px"
  section-lg: "128px"
  rail: "16px"
components:
  button-primary:
    backgroundColor: "{colors.aka}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "15px 24px"
    height: "52px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "15px 24px"
    height: "52px"
    typography: "{typography.label}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "15px 24px"
    height: "52px"
    typography: "{typography.label}"
  button-ghost-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "15px 24px"
    height: "52px"
    typography: "{typography.label}"
---

# Design System: HIKADO — Hikari Karate Dojo

## Overview

**Creative North Star: "The Match-Day Broadsheet"**

HIKADO is presented as a printed fight programme, not a gym landing page. The surface borrows the authority of a shiai scoreboard and the restraint of sumi ink on washi: whole fields of warm paper and deep black, hairline rules, numbered indexes, a red hanko seal and one decisive cinematic photograph per section. Nothing floats in card grids; content is edited onto the page with mastheads, folios and rules.

The system is deliberately low-tech in its materials and high-discipline in its rhythm. Type is oversized and compressed, then answered by small, widely tracked labels. Space is generous and structural: sections are separated by fields of colour, not by shadows or rounded containers. The single red is treated as ink applied by a stamp — present, precise and never spread across a layout.

Photography is monochrome reportage: real karateka in real light, treated as evidence of the practice. Motion is cinematic but brief, always subordinate to reading, and always removable.

**Key Characteristics:**
- Warm white and sumi black own entire sections; no neutral third field.
- One Japanese red, used as spot ink on ≤10% of any viewport.
- Condensed broadcast display type against small, tracked sans labels.
- Hairline rules, folio rails, numbered indexes and a hanko seal as the recurring graphic grammar.
- Grayscale photography with a slow, subtle hover return of colour.
- Flat surfaces; depth comes from tonal fields and photographic light.

## Colors

A two-field print palette — warm paper and sumi ink — cut by a single vermilion seal.

### Primary
- **Japanese Red** (#C62828): The one accent. Hanko seal, active program state, decisive headline words, primary buttons, focus rings, scroll cue and small rules. It is spot ink, not a background wash.
- **Seal Shadow** (#9E1F1F): Hover and pressed states of red, plus the enso stroke at low opacity. Never used as a large field.

### Neutral
- **Sumi Ink** (#101010): The dark field. Hero, philosophy, why-HIKADO, CTA, footer and the default page canvas.
- **Charcoal** (#1C1C1C): Image beds and the subtle raised surface inside dark fields.
- **Warm Paper** (#F5F3EF): The light field for About, Programs, Activities, Contact and the CTA content panel.
- **Bone White** (#FFFFFF): Headline text on dark fields and text on red. Not a background.
- **Smoke** (#B3AFA8): Secondary copy on dark fields and decorative kanji.
- **Sumi Gray** (#4C4944): Body copy on paper. Warmer and softer than pure black.
- **Ash** (#625F59): Labels and notes on paper.
- **Hairline Dark** (rgba(245, 243, 239, 0.16)): Rules and borders on ink.
- **Hairline Light** (rgba(16, 16, 16, 0.14)): Rules and borders on paper.

### Named Rules
**The Red Spot Rule.** Red appears as a stamp, a decisive word or a single action — never as a section background, a gradient or a decorative field. If red covers more than roughly a tenth of a viewport, it is wrong.

**The Two Fields Rule.** A section is either paper or ink. Do not place a paper card on an ink field or an ink card on a paper field to create "depth"; change the field or use a hairline.

## Typography

**Display Font:** Bebas Neue (with Arial Narrow, sans-serif)
**Body Font:** Manrope (with Helvetica Neue, Arial, sans-serif)
**Label Font:** Manrope, uppercase, tracked
**Japanese Accent:** Shippori Mincho (with Noto Serif JP, serif)

**Character:** A broadcast voice over a quiet clerical hand. Bebas Neue gives headlines the compression and authority of a fight poster; Manrope keeps everything else calm, modern and legible; Shippori Mincho supplies the cultural signature without decoration.

### Hierarchy
- **Display** (400, clamp(3.55rem, 8.4vw, 6rem), 0.84): Hero headline only. Uppercase, tight, bone white on photography.
- **Section** (400, clamp(2.7rem, 6.1vw, 5.6rem), 0.88): Section statements and the CTA. One red phrase per heading at most.
- **Sub** (400, clamp(2rem, 3.6vw, 3.25rem), 0.94): Program and card titles where a section-scale headline would overwhelm.
- **Body** (400, clamp(1rem, 1.08vw, 1.0625rem), 1.75): Maximum 68ch, `text-wrap: pretty`. Paper sections use Sumi Gray, dark sections use Smoke.
- **Label** (600, 0.6875rem, 0.18em, uppercase): Mastheads, folios, metadata, program categories, buttons and footer rails. Never used for sentences longer than a short note.
- **Japanese** (500, 0.8–2rem, 1): Vertical or horizontal accents, always `aria-hidden` when decorative.

### Named Rules
**The One Display Voice Rule.** Bebas Neue is for statements, never for body copy, labels or long program descriptions. A display line that needs a comma usually belongs in Manrope.

**The Small Label Floor.** Functional text never renders below 11px. Masthead labels may be quiet, but they must remain readable on a phone in daylight.

## Layout

A single 1440px shell (`--shell`) with fluid gutters of `clamp(1.25rem, 4.2vw, 4.5rem)`. Sections stack as full-bleed fields; the shell constrains content, not colour.

The editorial grid is 12 columns on large screens. Asymmetric splits are preferred: 7/5 or 8/4 for heading and support copy, 5/7 for sticky image and program list. At 1024px the grid keeps its proportions with a narrower gutter; below 1024px most splits collapse to one column while retaining the masthead rail. Below 768px the mobile masthead shortens to the wordmark, Japanese accent and menu; section padding tightens to 5rem.

A repeated folio rail opens each section: a small tracked label on the left, a kanji or index on the right, and a hairline underneath. Program rows use a 4-column grid (index, title, meta, control). Contact rows use a 7.5rem label column and a flexible value column, collapsing below 480px. Vertical rhythm is 8px-based, with section padding of 5rem / 7rem / 8rem.

The page must never scroll horizontally at any width from 320px to 1920px. Full-bleed photography is clipped by its own frame, not by the document.

## Elevation & Depth

The system is flat by default. There are no ambient card shadows, no glass panels and no floating layers. Depth is conveyed by:
- alternating paper and ink fields,
- photographic light and a graded hero scrim,
- hairline rules that sit on the surface like printed registration marks,
- one structural shadow under the lightbox image, where the photograph must separate from the black overlay.

### Shadow Vocabulary
- **Lightbox Lift** (`box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5)`): The enlarged gallery photograph only.
- **Seal Inner Keyline** (`box-shadow: inset 0 0 0 1px rgba(245, 243, 239, 0.45)`): The hanko seal, so the red stamp reads as pressed paper.

### Named Rules
**The No-Float Rule.** Surfaces do not hover above the page. If an element needs separation, use a rule, a field change or a photographic edge — not a drop shadow.

## Shapes

Corners are square. Buttons, images, panels, fields and menu surfaces all use 0px radius; the only exception is the 2px hanko seal, which reads as a physical stamp, and the 1px focus radius. Borders are 1px hairlines, often at 14–16% opacity. There are no pills, no blobs and no rounded cards.

Recurring geometry: the vertical rectangle of the seal, the perfect circle of the enso, the horizontal rule, and the full-bleed photographic rectangle. The footer closes with an oversized cropped HIKADO wordmark, treated as a printed colophon rather than a logo lockup.

## Components

### Buttons
- **Shape:** Square (0px radius), 1px border, 52px minimum height, 15px × 24px padding.
- **Primary:** Japanese Red field, bone text, uppercase 11px Manrope at 0.16em. Hover inverts to bone with ink text; active scales to 0.96.
- **Ghost:** Transparent with a 32%-opacity paper border on dark fields; hover fills paper and flips text to ink.
- **Ink / Outline Ink:** Used on paper fields. Ink fills black and inverts on hover; outline starts transparent with a 35%-opacity ink border.
- **Icon behavior:** Lucide arrow at 15–16px, translating 2px up and right on hover. No icon-only buttons except the menu and lightbox controls, which carry `aria-label`.

### Links
- **Editorial link:** 11px uppercase, 700 weight, 0.16em tracking, with a 1px underline that wipes away from right to left on hover.
- **Nav link:** 11px uppercase with a 1px underline that grows from left on hover and stays for the active section.
- **Inline contact link:** Sentence-case Manrope at 15px with a 1px underline at low opacity, turning red on hover.

### Cards / Containers
- **Corner Style:** Square (0px).
- **Background:** Photography sits on Charcoal; text sits directly on the section field.
- **Shadow Strategy:** None (see Elevation & Depth).
- **Border:** 1px hairline only, usually as a top or bottom rule.
- **Internal Padding:** 0 for images; 16–24px for text blocks inside photographic overlays.

### Navigation
Sticky masthead, transparent over the hero, then ink at 92% opacity with a 1px bottom hairline once the page scrolls. Logo left, centered section links, red Join Us action right. Active section is indicated by a persistent underline and `aria-current`. The mobile menu is a full-screen ink panel revealed by a clip-path wipe, with staggered items, a scroll lock, a focus trap and Escape to close; the hamburger morphs into a close cross.

### Program Row (signature)
A numbered accordion edited like a programme listing: 2.4rem index, condensed title, category/meta, and a plus/minus control. The open row turns red, reveals a grid-rows transition, and drives a sticky 4:5 preview image on desktop. Collapsed panels use `inert`; the preview cross-fades between grayscale photographs.

### Seal (signature)
A vertical red rectangle with an inset keyline and two kanji (光道), at 4.35rem × 6.5rem in the hero, 2rem type. It is the brand's stamp and appears once per viewport at most.

### Gallery Tile (signature)
Masonry columns (2 on mobile, 3 from 768px), square-cornered, grayscale at rest. Hover scales the image 1.04 and returns partial colour while a bottom caption gradient rises into place. Every tile is a button that opens the accessible lightbox; captions remain visible on touch devices.

### Lightbox
Full-viewport ink overlay at 97% opacity, three rows: masthead, image, caption/navigation. The image keeps its grayscale treatment, enters with a 0.45s scale/fade, and is capped at 76svh. Arrow keys navigate, Escape closes, focus is trapped and restored to the originating tile.

## Do's and Don'ts

### Do:
- **Do** alternate whole paper and ink sections and let the field change carry the composition.
- **Do** keep red to a seal, a word, a rule or one action per view.
- **Do** use Bebas Neue for short statements and Manrope for anything that must be read at length.
- **Do** use hairlines, folios and indexes to create editorial rhythm.
- **Do** keep functional text at 11px or larger, with 0.18em tracking on uppercase labels.
- **Do** treat every photograph as grayscale reportage with a slow partial-colour hover.
- **Do** provide a reduced-motion expression of every animation and never hide content behind motion.
- **Do** preserve square corners, flat surfaces and generous section padding.

### Don't:
- **Don't** introduce rounded cards, pills, glassmorphism or floating panels.
- **Don't** use red as a section background, gradient or large decorative wash.
- **Don't** add drop shadows except the lightbox lift and the seal keyline.
- **Don't** set sentences in uppercase, Bebas Neue or below 11px.
- **Don't** place a paper card on ink or an ink card on paper to fake depth.
- **Don't** add a second accent colour, gradient text or neon glow.
- **Don't** animate content in a way that blocks reading, scrolling or keyboard access.
