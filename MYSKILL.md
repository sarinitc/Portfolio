# 🎯 My Skills Section — Animation Improvements

This document describes **only the animation behavior** for the **My Skills** section.  
Layout, colors, and content must remain unchanged.

Animations should feel **clean, calm, and professional**, suitable for a software developer portfolio.

---

## Animation Library
- **Framer Motion**

---

## 1️⃣ Scroll-In Animation (Entry)

### Section Title
When the **My Skills** section enters the viewport:

- Opacity: `0 → 1`
- Translate Y: `20 → 0`
- Duration: `0.5s`
- Easing: `easeOut`

---

### Skill Cards
Animate cards **one by one** using staggered motion:

- Opacity: `0 → 1`
- Translate Y: `30 → 0`
- Scale: `0.95 → 1`
- Delay between cards: `0.08 – 0.12s`
- Animation runs **once only**

---

## 2️⃣ Hover Animation (Card Interaction)

When hovering a skill card:

- Card lifts slightly (`y: -6`)
- Soft shadow or glow appears
- Subtle border or accent highlight
- Icon animation:
  - Scale `1 → 1.08`
  - OR rotate `0° → 8°`
- Transition:
  - Duration: `0.25s`
  - Easing: `easeOut`

⚠️ Avoid bounce, shake, or exaggerated effects.

---

## 3️⃣ Animation Reset Behavior

- Do **not** replay animations on scroll back
- Use viewport configuration:
  - `once: true`

---

## 4️⃣ Performance & Accessibility

- Respect `prefers-reduced-motion`
  - Disable or simplify animations if enabled
- Avoid continuous or looping animations
- Use GPU-friendly properties only:
  - `opacity`
  - `transform`

---

## 5️⃣ Code Structure Guidelines

- Use `motion.section` as the container
- Use `variants` for parent and child animations
- Keep animation values reusable
- Comment animation logic clearly

---

## Final Goal

The animation should feel:

> Smooth, minimal, and professional — like a real software engineer portfolio.

Not flashy.  
Not distracting.  
Just **clean motion**.
