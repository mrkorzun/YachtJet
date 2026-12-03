<div align="center">

# YachtJet

**A responsive landing page for a yacht rental company, built with HTML, modern CSS and vanilla JavaScript.**

[**Live demo**](https://mrkorzun.github.io/YachtJet/) ·
[Report an issue](https://github.com/mrkorzun/YachtJet/issues)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-663399?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?logo=svg&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?logo=googlefonts&logoColor=white)
![modern-normalize](https://img.shields.io/badge/modern--normalize-333333?logo=css&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)

[![YachtJet preview on desktop and phone](docs/preview.jpg)](https://mrkorzun.github.io/YachtJet/)

</div>

---

## About the project

YachtJet is a single-page website that presents a yacht fleet, the benefits of
renting, customer reviews and a booking request form. The goal was to turn a
Figma design and a written specification into a fast, responsive and semantic
page without frameworks or a build step.

|             |                                                |
| ----------- | ---------------------------------------------- |
| **Type**    | Learning project, landing page                 |
| **Role**    | Front-end development                          |
| **Design**  | Provided Figma mockup and technical spec       |
| **Layouts** | Fluid from 320px; 375px, 768px, 1280px, 1440px |

## Skills demonstrated

- **Responsive layout:** mobile-first styles with Flexbox, Grid and native CSS nesting.
- **Semantic markup:** page landmarks, ordered, unordered and description lists, a hidden heading where the design has none.
- **Responsive images:** separate crops for phone, tablet and desktop, each in 1x and 2x.
- **Performance:** lazy loading below the first screen and reserved image dimensions.
- **Forms:** native validation with required fields and input patterns.
- **Vanilla JavaScript:** a mobile menu with keyboard and focus handling.
- **SVG:** all interface icons served from a single sprite, plus an SVG favicon.

## Mobile experience

<p align="center">
  <img src="docs/mobile.jpg" width="260" alt="YachtJet on a phone" />
  &nbsp;&nbsp;
  <img src="docs/mobile-menu.jpg" width="260" alt="YachtJet mobile menu" />
</p>

## Challenges and solutions

| Challenge | Solution |
| --- | --- |
| The design uses a different crop of each photo on every screen size | Used `picture`, `source` and `srcset`, so the browser downloads only the matching file |
| The source hero image was a single 3.8 MB file | Exported six variants from 44 KB to 582 KB, chosen by screen width and pixel density |
| The email pattern from the specification is invalid in modern browsers, so it validated nothing | Escaped the hyphen and the dot and replaced the `A-z` range |
| At 1440px some photo blocks are wider than the desktop export and would be upscaled | Reused the larger tablet crop and aligned it with `object-position` |
| The page behind an open mobile menu stayed scrollable and focusable | Locked scrolling, marked the background `inert` and returned focus on close |
| The design shows fewer cards on small screens but has no slider | Kept all content and let the cards wrap |

## Tech stack

| Area | Tools |
| --- | --- |
| Markup | HTML5 |
| Styles | CSS3 (custom properties, nesting, Flexbox, Grid), modern-normalize |
| Scripts | Vanilla JavaScript |
| Assets | SVG sprite, retina JPEG, Google Fonts (Inter) |
| Design | Figma |
| Delivery | GitHub Pages |

## Accessibility

- Form fields have labels for screen readers.
- Icon-only links and buttons have accessible names.
- Content images have descriptive alternative text.
- The mobile menu closes with Escape, moves focus on open and close, and reports its state with `aria-expanded`.

## Project structure

```text
YachtJet/
├── css/          # styles, grouped by page section
├── docs/         # README images
├── img/
│   ├── avatars/  # review portraits
│   ├── desktop/  # 1280px and up
│   ├── tablet/   # 768px and up
│   ├── mobile/   # up to 767px
│   ├── favicon.svg
│   └── sprite.svg
├── js/           # mobile menu
└── index.html
```

## Getting started

Requires a modern browser with CSS nesting support and any static server.
Opening the file directly will not load the SVG sprite.

```bash
git clone https://github.com/mrkorzun/YachtJet.git
cd YachtJet
npx serve .
```

You can also use the Live Server extension for VS Code.

## Author

**Romario Korzun**, front-end developer

[GitHub](https://github.com/mrkorzun) ·
[LinkedIn](https://www.linkedin.com/in/mrkorzun)

## License

Released under the [MIT License](LICENSE).

---

<sub>This is a learning project. YachtJet is not a real company.</sub>
