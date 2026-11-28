# Aryan Kapil Portfolio

**Films, design, photography and robotics — one portfolio.**

A personal portfolio for Aryan Kapil, a Robotics & Automation undergraduate and filmmaker. The site brings engineering projects, film notes, artwork, photography and client work together in a burgundy-and-cream visual identity.

[Visit the portfolio](https://aryankapil.netlify.app/) · [Explore the engineering projects](https://aryankapil.netlify.app/work) · [Browse creative work](https://aryankapil.netlify.app/creatives)

![Landing page with Aryan's name, embossed mandala artwork and four navigation links](docs/screenshots/landing.jpg)

## Contents

- [What you can explore](#what-you-can-explore)
- [A look around](#a-look-around)
- [Engineering projects](#engineering-projects)
- [Mobile experience](#mobile-experience)
- [Run locally](#run-locally)
- [Content and repository layout](#content-and-repository-layout)
- [Security](#security)
- [Deployment](#deployment)

## What you can explore

| Area | What is inside |
|---|---|
| **About Me** | Personal introduction, portrait, Research CV, email and Instagram links. |
| **Creatives** | Film, Design, Theatre and Photography, with dedicated pages and previous/next navigation. |
| **Film** | Lakeer, Social Anxiety, Ek Kadam Door and Ditched, in that order, with project notes, roles and external Watch links. |
| **Design & Photography** | Natural-proportion image grids and full-screen viewers with previous/next controls, keyboard navigation and touch swiping. |
| **Client Work** | Wildstone, Kaalikh BTS, nine Focus Tek photographs and test edits, with the stated credits preserved. |
| **Robotics** | Chitti, Syringe Twin, CSI Sense and Assistive Ground-Hazard Detection, with context and supplied project imagery. |

## A look around

Screenshots below show the actual running portfolio, rather than concept mockups.

### Engineering and creative work

![Robotics landing page with project context on the left and covers on the right](docs/screenshots/robotics.jpg)

![Creative category covers](docs/screenshots/creatives.jpg)

<table>
<tr>
<td width="50%"><img src="docs/screenshots/design.jpg" alt="Design gallery with titled artwork"/><br/><strong>Design</strong> — poster and merchandise artwork, captions and space for project notes.</td>
<td width="50%"><img src="docs/screenshots/photography.jpg" alt="Photography masonry gallery"/><br/><strong>Photography</strong> — a masonry gallery that preserves each photograph's proportions.</td>
</tr>
</table>

### About Aryan

![About Me page with portrait, introduction and contact links](docs/screenshots/about.jpg)

## Engineering projects

| Project | Portfolio context |
|---|---|
| **Chitti** | Webcam gestures controlling a simulated hand in CoppeliaSim, with a separate offline EEG exploration. |
| **Syringe Twin** | A team-built digital twin of a six-station syringe assembly cell, with Python simulation and supervisory OpenPLC integration. [Project repository](https://github.com/SHIN522/syringe-twin). |
| **CSI Sense** | Wi-Fi CSI sensing development, including the two-board prototype and a clear distinction between synthetic model experiments and real-world validation. |
| **Assistive Ground-Hazard Detection** | A YOLO11n road-damage experiment, directional zones and risk labels, with detection and pedestrian-safety limitations stated. |

This repository presents the projects. Their simulation, firmware and model-training systems are separate; opening this portfolio does not run those systems. Project descriptions distinguish reported experiments, implemented work and future plans.

## Mobile experience

The permanent sidebar gives way to a circular menu button. Images can be opened in a full-screen viewer, and the project navigation remains available below each page. Reduced-motion preferences disable decorative motion.

<table>
<tr>
<td width="50%" align="center"><img src="docs/screenshots/mobile-navigation.jpg" width="280" alt="Mobile navigation drawer with About Me first and Robotics last"/><br/><strong>Navigation drawer</strong></td>
<td width="50%" align="center"><img src="docs/screenshots/mobile-viewer.jpg" width="280" alt="Expanded design image with previous and next controls"/><br/><strong>Full-screen image viewer</strong></td>
</tr>
</table>

## Run locally

Use **Node.js 22** and npm.

```sh
git clone https://github.com/SHIN522/Aryan-Kapil-Creative-Portfolio.git
cd Aryan-Kapil-Creative-Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

For a production build:

```sh
npm run build
npm run start
```

With that production server running, use another terminal for the security checks:

```sh
npm run test:security
npm audit
```

The regression checks verify security headers, fresh CSP nonces, non-cacheable HTML and rejection of the retired contact endpoint. They do not send email.

## Content and repository layout

```text
app/                    Pages, metadata, social preview and retired contact route
components/             Galleries, navigation, image frames and landing artwork
content/                Film notes, design captions and image manifests
public/portfolio/       Optimized portfolio images and selected Research CV
public/client-work/     Client-work thumbnails and Focus Tek photographs
public/fonts/           Locally served Humane fonts and font license
proxy.ts                Per-request CSP nonce and response security headers
next.config.ts          Next.js configuration and baseline response headers
tests/security.mjs      HTTP security regression checks
docs/screenshots/       Screenshots used in this README
netlify.toml            Netlify build configuration
```

| To edit | Start here |
|---|---|
| Film order, notes and credits | `content/films.json` |
| Design titles and project notes | `content/design-notes.json` |
| Photography and theatre image lists | `content/media.json` |
| Focus Tek gallery | `content/focus-tek-images.json` |
| About Me introduction | `app/about/page.tsx` |
| Robotics project descriptions | `app/work/` |
| Colors, spacing and typography | `app/globals.css` |
| Shared-link title and preview image | `app/layout.tsx`, `app/opengraph-image.tsx` |

## Security

- HTML responses use a fresh, per-request **Content Security Policy nonce** for framework scripts. Inline event-handler attributes and unapproved parser-inserted scripts are blocked. Inline styles remain allowed for the existing layout and animation styles.
- Framing is blocked with **CSP `frame-ancestors 'none'`** and **`X-Frame-Options: DENY`**.
- The application also sends `nosniff`, a restrictive permissions policy and `strict-origin-when-cross-origin` referrer policy.
- Pages render per request and HTML is not cached, so a nonce is not reused across cached responses. Public image and font assets remain separate from this policy.
- The unused public mail relay is retired. `POST /api/contact` returns **410 Gone** without parsing or forwarding submissions. Contact is through the direct email link on About Me.
- No form-service credentials or CAPTCHA configuration are needed for the current site.

Security checks cover the application responses; they do not audit GitHub or Netlify account settings. Dependency audits should be rerun when packages change.

## Deployment

The production site is hosted on **Netlify**, connected to this repository's `main` branch. Netlify runs `npm run build` with Node.js 22 and its Next.js adapter.

After a deployment, check the live page, mobile menu and image viewer. Application headers are returned by Next.js and the request proxy, rather than relying only on static Netlify header rules.

The portfolio is built with **Next.js 16, React 19, TypeScript and CSS**, with locally served image and font assets. Project media and credits belong to their respective creators; publishing the repository does not grant a separate license to reuse them.
