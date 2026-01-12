# Ambiance — Interactive Room Experience

Ambiance is an interactive room showcase built with React, focusing on **day/night ambiance** and **real-time lighting interaction**.  
Instead of traditional product listings, this project highlights how lighting and atmosphere change the perception of a space.

The main goal is to create a **minimal, black & white showroom experience** where users explore lighting naturally through interaction.

---

## ✨ Key Features

- **Day / Night Mode**
  - Switch between daylight and nighttime environments.
  - Clean black & white design with no artificial color grading.

- **Lights On / Off Interaction**
  - Lights can be turned on only at night.
  - Smooth, real-time lighting feedback without visible image transitions.
  - Images remain raw — no filters or overlays applied.

- **Room-Based Visual States**
  - Each room has three dedicated visuals:
    - Day
    - Night
    - Night with lights on
  - All visuals are managed centrally via data configuration.

- **Minimal UI Philosophy**
  - No emojis, no heavy animations.
  - Subtle motion used only to support realism.
  - Focus on content and atmosphere.

---

## 🛠 Tech Stack

- **React**
- **React Router**
- **Context API + Reducer** (global ambiance state)
- **Framer Motion** (micro-interactions only)
- **Vanilla CSS** (no UI framework)
- **Vite**

---

## 🧠 Architecture Overview

- **Single Source of Truth**
  - All room visuals are defined in `src/data/rooms.js`.
  - Components only react to the current `scene` state.

- **State-Driven UI**
  - `day`, `night`, `nightLights` scenes control the entire experience.
  - UI never decides visuals — state does.

- **Clean Component Responsibility**
  - Data → `rooms.js`
  - State → `AmbianceContext`
  - UI → purely presentational components

---
https://ambiance-drab.vercel.app/
