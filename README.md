# Personal Portfolio Website — Henry Maspons

- **GitHub Repository URL:** https://github.com/Noodelays/Noodelays.github.io
- **Published Website URL:** https://Noodelays.github.io/

## Project Overview
A mobile-first, accessible personal portfolio website built by Henry Maspons using semantic HTML5, modern CSS3 (Flexbox & Grid), and vanilla JavaScript. The site introduces my background, displays technical competencies, dynamically renders filterable project cards, and validates user inquiries client-side.

## Technologies Used
- **HTML5:** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), accessible forms, and structured tables.
- **CSS3:** Mobile-first architecture, CSS custom properties (light/dark themes), Flexbox, CSS Grid, and responsive media queries (`768px` and `1100px`).
- **JavaScript (ES6+):** Accessible mobile dropdown navigation, `localStorage` theme persistence, `JSON.stringify()` / `JSON.parse()` data handling, dynamic DOM generation, and client-side form validation.

## Key Features
- **Responsive Mobile-First Navigation:** Collapsible keyboard- and pointer-accessible menu button on mobile (`aria-expanded`, `Escape` key support) that transitions into a horizontal bar on tablet/desktop.
- **Dynamic Project Showcase:** Projects stored as structured objects, serialized/parsed with JSON, and filtered dynamically without page reloads.
- **Dark/Light Mode Toggle:** High-contrast theme switcher saved across sessions.
- **Accessible Contact Form:** Validates 6 distinct form inputs with inline ARIA error messages and focus management.

## Folder Structure
- `index.html`, `style.css`, `script.js` — Core source files
- `images/` — Optimized `.jpg` portrait and project screenshots
- `wireframes/` — Low-fidelity and high-fidelity `.jpg` homepage mockups
- `documentation/` — `performance_report.pdf` and `usability_testing.pdf`