# Technology showcase section: design

**Status:** approved 2026-12-17

**Why:** Guests include students and developers, but also family and local visitors. The page should show the tech stack in motion and let non-technical guests understand what it is for.

## Approaches

1. **New section before Courses (chosen).** Room for motion and explanation; slightly longer page.
2. Extend the existing course cards. Shorter page, but crowded cards.
3. Video or GIF. Eye-catching, but slow on mobile data from a WhatsApp link.

## Design

- Section "Technology You Already Use", between Save the Date and Courses, with a nav link.
- Two logo rows gliding in opposite directions, each logo with its name; pause on hover.
- Six cards, one per course area: AI, Java business software, data analysis, data engineering, web and apps, cloud. Each has a small looping animation, an everyday example and the real tools underneath.
- Existing navy / gold / ivory style and motion primitives; no new dependencies.
- Under reduced motion nothing moves and every logo is still reachable.

## Constraints

- Examples explain the technology. They must not suggest Vertex built those products, or state which tools a named product uses.
- Asset paths stay relative (`./tech-icons/...`).

## Builder's calls

- Animations are inline SVG, so they stay sharp and add little weight.
- The 194 kB Linux logo is left out of the rows to keep the page light on mobile.
- No test runner exists and none is added; checked by build and in a browser.
