# Ram Suryawanshi · Personal Profile Card

A responsive, single-page personal profile card for a full stack developer. It is built with plain HTML, CSS and JavaScript, with no framework, no build step and no dependencies to install.

**Live demo:** `https://<your-username>.github.io/<repo-name>/` *(replace after deploying)*

<!-- Add a screenshot after deploying:
![Profile card preview](./screenshot.png)
-->

## Features

- **Responsive, three layouts**
  - Mobile: stacked card with a hamburger menu.
  - Tablet: horizontal profile header and a two-column details section.
  - Desktop: two-pane card with the profile on the left and content on the right.
- **Light and dark mode**
  - Defaults to the system preference and remembers the user's choice in `localStorage`.
  - A tiny inline script in `<head>` applies the saved theme before first paint, so there is no flash of the wrong theme.
- **Floating glass navbar**
  - A sliding highlight follows hover and the active section.
  - Scroll spy updates the active link as you scroll.
  - A scroll progress line runs along the bottom of the bar.
  - On mobile, the hamburger menu holds the links, a Dark mode switch and a "Let's talk" button.
- **Profile summary** and **animated skill bars**, with percentages that count up on load.
- **Infinite tech stack carousel**: scrolls right to left, pauses on hover or keyboard focus, and shows ten technology logos.
- **Two functional extras**
  - *Copy email*: uses the Clipboard API with a fallback and an accessible toast confirmation.
  - *Save contact*: downloads a `.vcf` vCard that imports into phone and desktop contacts apps.
- **Cursor-following rabbit**: it hops after the mouse and follows taps and finger drags on touch screens.
- **Apple-style visuals**: a frosted glass card over a slowly drifting gradient background.
- **Entrance animations**: staggered reveal, a spinning avatar ring, drifting glows in the profile pane and a pulsing availability dot.

## Tech

| Area | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Vanilla CSS with custom properties, `clamp()`, `backdrop-filter`, grid and flexbox |
| Behavior | Vanilla JavaScript (ES5-style, no modules) |
| Fonts | [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) for headings, [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) for the UI, with the system font for body text |
| Logos | Inlined as data-URI SVGs, so the carousel works offline |

## Project structure

```
.
├── index.html   # Markup and the inline theme bootstrap script
├── styles.css   # All styling, tokens, breakpoints and animations
├── script.js    # Theme toggle, menu, scroll spy, carousel, copy/vCard, rabbit
└── README.md
```

## Getting started

No installation is needed.

1. Download or clone the repository.
2. Keep `index.html`, `styles.css` and `script.js` in the same folder.
3. Open `index.html` in a browser.

To serve it locally instead:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Customization

### Your details
- **Name and role:** edit the `<title>`, the meta description, the brand block in the navbar, the `<h1>` in the profile pane and the "RS" initials in the avatar and brand mark in `index.html`.
- **Email and contact card:** change the `EMAIL` constant and the `FN`, `N` and `TITLE` lines of the vCard in `script.js`.
- **Profile summary:** edit the paragraph inside `#summary` in `index.html`.

### Skills
Each skill is a list item in `index.html`. Update the label, the percentage text, the `data-to` value (used by the count-up) and the `--level` style on the bar so all three agree:

```html
<span class="pct" data-to="90">90%</span>
...
<i style="--level:90%"></i>
```

### Tech stack logos
Each chip in `#chipList` holds an `<img>`. To use your own logo, replace its `src` with a local file such as `logos/react.svg`. Keep `alt=""`, because the chip text already names the technology. To add or remove a chip, edit the `<li class="chip">` entries. The loop is duplicated automatically in JavaScript. The carousel speed is the `36s` value on `.marquee-track` in `styles.css`.

### Colors and background
Design tokens live at the top of `styles.css`, with separate sets for light and dark:

| Token | Controls |
| --- | --- |
| `--accent` | Buttons, links, skill bars |
| `--glass`, `--glass-line` | Card and navbar transparency and edge |
| `--m1` to `--m4` | The four background gradient glows |

### Rabbit
In `script.js`, `GAP` sets how far the rabbit stays from the pointer and `.1` in the `step` calculation sets its speed. To remove it, delete the `<div class="rabbit">` block in `index.html`, the `.rabbit` rules in `styles.css` and the rabbit section of `script.js`.

## Responsive breakpoints

| Range | Layout |
| --- | --- |
| Under 768px | Single column, hamburger menu |
| 768px to 1023px | Inline navbar, horizontal profile header, two-column details |
| 1024px and up | Two-pane card, full-width tech stack carousel |

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`), plus visible focus outlines.
- The theme toggle and menu button expose their state with `aria-pressed` and `aria-expanded`.
- The toast confirmation uses `role="status"` with `aria-live="polite"`.
- Interactive controls have a tap target of at least 44px.
- `prefers-reduced-motion` is respected. Animations, the carousel and the rabbit are switched off, and the carousel becomes a static, wrapped set of chips.
- Escape closes the mobile menu.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The frosted glass effect uses `backdrop-filter`, which degrades to a plain translucent card in browsers that don't support it.

## Deployment

The site is static, so any static host works.

**GitHub Pages**
1. Push the files to a public repository.
2. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
3. The site appears at `https://<your-username>.github.io/<repo-name>/`.

**Netlify Drop**: drag the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop) for an instant live URL.

> **Cache note:** `index.html` links the stylesheet and script as `styles.css?v=3` and `script.js?v=3`. Bump the number whenever you redeploy changes, so returning visitors don't get stale files.

## Credits

- Technology logos from [Devicon](https://devicon.dev) (MIT), and the AI / ML icon from [Lucide](https://lucide.dev) (ISC).
- Fonts from Google Fonts, under the SIL Open Font License.

Technology names and logos are trademarks of their respective owners.

## License

Released under the [MIT License](https://opensource.org/licenses/MIT). Add a `LICENSE` file if you want the terms to be explicit in the repository.
