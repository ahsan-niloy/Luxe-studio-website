---
name: Luxe Studios
description: Olive and linen, warm and photograph-led, for a Kamloops wedding photography and film studio.
colors:
  brand-olive: "#717342"
  brand-olive-text: "#5d5f36"
  brand-olive-deep: "#4a4b2c"
  olive-wash: "#f5f5ec"
  linen: "#f0eee8"
  paper: "#ffffff"
  stone-sunken: "#e5e2d9"
  stone-band: "#cac9b6"
  stone-field-border: "#858478"
  stone-secondary: "#66655c"
  ink: "#1f1f1b"
  success: "#4a6b32"
  error: "#9a3434"
  warning: "#85611a"
typography:
  display:
    fontFamily: "Clash Display, General Sans, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.444rem + 4.507vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Clash Display, General Sans, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.648rem + 1.502vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Clash Display, General Sans, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.162rem + 0.376vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.33
  body:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Clash Display, General Sans, system-ui, sans-serif"
    fontSize: "clamp(0.9375rem, 0.915rem + 0.094vw, 1rem)"
    fontWeight: 500
    lineHeight: 1.25
rounded:
  sm: "8px"
  control: "12px"
  lg: "16px"
  card: "24px"
  media: "32px"
  chip: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "16": "64px"
  "24": "96px"
  "36": "144px"
components:
  button-primary:
    backgroundColor: "{colors.brand-olive}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.brand-olive-text}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.brand-olive-deep}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px"
  button-ghost:
    textColor: "{colors.brand-olive-text}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "48px"
  chip:
    backgroundColor: "{colors.olive-wash}"
    textColor: "{colors.brand-olive-deep}"
    rounded: "{rounded.chip}"
    padding: "6px 12px"
---

# Design System: Luxe Studios

The live reference is [Design System/index.html](Design%20System/index.html). The source of truth for values is `Design System/css/tokens.css`; component styles are in `Design System/css/components.css`. This file explains how to use them.

## Overview

**Creative North Star: "The Open Sky Over Kamloops"**

The photographs carry the feeling. The interface gives them room: warm linen surfaces, one olive brand colour, soft corners and calm type. It should read like a small, confident studio that knows its craft, never like a template.

**Key characteristics:**
- Photograph-led. Large images, edge to edge or with 32px corners.
- Warm neutrals only. No cool greys and no pure black.
- One primary action per view, usually booking.
- The pale backdrop word behind section headings is the signature.
- Motion answers people. Nothing loops or plays on its own.

## Colors

One brand hue on a warm stone ramp.

### Primary
- **Luxe Olive** (brand-olive): button fills, the featured package, selected chips. White text sits on it at 5:1.
- **Text Olive** (brand-olive-text): olive words, links and the active nav item on linen (5.7:1).
- **Deep Olive** (brand-olive-deep): text on the footer band and secondary button labels.

### Neutral
- **Linen** (linen): the page.
- **Paper** (paper): cards, inputs, anything sitting on top of the page.
- **Stone Band** (stone-band): the footer.
- **Ink** (ink): headings and body text. **Stone Secondary** (stone-secondary): supporting text and placeholders.
- **Field Border** (stone-field-border): form field outlines, 3:1 or better.

### Feedback
Success, error and warning pair dark text with a pale tint of the same hue.

### Named Rules
**The Olive Text Rule.** Olive 500 is a fill, not a text colour on linen (4.3:1). Words use olive 600 or 700.

**The Warm Grey Rule.** Every neutral comes from the stone ramp.

## Typography

**Display:** Clash Display (Medium 500, Semibold 600). Headlines, buttons, navigation.
**Body:** General Sans (400, 500, 600, italic). Paragraphs, forms, captions.

Both are self-hosted from `Design System/fonts/` under the ITF Free Font License.

### Hierarchy
- **Display** (600, 40 to 88px): the home hero only.
- **Headline** (600, 32 to 48px): section titles. Page titles use 40 to 64px.
- **Title** (500, 20 to 24px): questions and small headings. Card titles use 24 to 32px at 600.
- **Body** (400, 16px, line height 1.625, up to 68 characters a line). Intros use 18 to 20px.
- **Label** (500, 15 to 16px): buttons and navigation, sentence case.

### Named Rules
**The No Eyebrow Rule.** Do not stack small capital labels above headings. The backdrop word already introduces a section.

## Layout

A 4px space scale. Content is centred at 1440px maximum. Fluid tokens run from a 375px phone to a 1440px desktop: section spacing 64 to 144px, page margin 20 to 144px, gutter 16 to 24px. Breakpoints: mobile up to 640px, tablet up to 1024px, desktop above. Navigation folds into a full-screen menu below 960px.

Tight groups, generous separation: more space above a heading than below it.

## Elevation & Depth

Mostly flat. Depth comes from white surfaces on linen.

### Shadow Vocabulary
- **Card** (`0 8px 24px -8px rgb(18 18 16 / 0.1)`): hover on interactive cards.
- **Raised** (`0 24px 48px -20px rgb(18 18 16 / 0.3)`): menus and floating panels.

Focus is a 2px olive 600 outline with a 2px offset, white on olive and on photographs. Glass (dark tint with 16px blur) is only for chips sitting on photographs.

## Shapes

Corners grow with size: 8px small tiles, 12px buttons and inputs, 16px alerts, 24px cards, 32px photographs, full for chips. Never nest a card inside a card.

## Components

The documentation page shows every state. In short:

- **Buttons:** primary (olive), secondary (white with a stone border), ghost. Medium is 44px tall, large 56px. Hover darkens, press nudges 1px, loading keeps the width and shows a spinner. An icon goes after the label only when it shows the destination.
- **Text link:** olive 600, medium weight, underlined.
- **Form fields:** visible label above, 48px tall, 12px corners. Errors sit under the field and say how to fix it.
- **Choice chips:** radio groups drawn as pills, olive with a tick when chosen.
- **Section heading:** pale backdrop word (stone 200, `aria-hidden`) behind a real heading.
- **FAQ:** native `details` and `summary`.
- **Work card:** 3:4 photo, the whole card is one link, couple names over a soft bottom shade.
- **Testimonial:** photo beside the quote on an olive wash.
- **Package card:** title, short description, price, inclusions, one button. One package may be featured on olive.
- **Header:** the roundel logo alone, five links, one booking button. White over photographs.
- **Footer:** stone 300 band with olive 700 text.

### Logo
The white roundel with ink lettering is the primary mark, at 56px or larger. The lettering alone (ink or white) is for places where a circle would crowd a photograph.

## Do's and Don'ts

### Do:
- **Do** let one strong photograph lead each view, and set type where the photo is quiet (sky, wall, shade).
- **Do** write button labels as plain verbs in sentence case: "Check availability", "Send inquiry".
- **Do** call the studio "Luxe Studios", plural, everywhere.
- **Do** use `.btn--primary` once per view.
- **Do** respect reduced motion. The duration tokens already collapse for it.

### Don't:
- **Don't** place text or buttons across a face.
- **Don't** use olive 500 text on linen or on the footer band.
- **Don't** invent reviews, prices or numbers. Leave the slot until real content exists.
- **Don't** add scroll-in animations by default. One page-load moment at most.
- **Don't** use gradient text, one-sided accent bars, or glass as decoration.
