# Illumination Media Website — entire project

This project’s pages, files, and uploads as this browser tab had them at export.
Anything left out is listed below.

## Contents

### Page 1

- `Nav.dc.html` — Navbar (shared)
- `Footer.dc.html` — Footer + CTA (shared)
- `Gallery.dc.html` — Portfolio gallery (shared)
- `Main.dc.html` — Home
- `About.dc.html` — About
- `Events.dc.html` — Events
- `Media.dc.html` — Media
- `Studio.dc.html` — StudioByIllumination
- `Careers.dc.html` — Careers
- `Contact.dc.html` — Contact

### Page 2

- `Artboard-zxwr.dc.html` — Artboard 1

### Page 3

- `Artboard-3bw3.dc.html` — Artboard 1

### Other files

- `canvas.json` — the canvas: its pages, where each artboard sits, its notes and shapes
- `assets/` — files uploaded to the design (images, fonts, media)
- `_runtime/` — what runs the pages in a browser; not part of the design

## Uploaded files

Images, fonts and media uploaded to the design are written once each under
`assets/` — 16 in this export — and the exported files refer to them there. A
reference a script puts together while the page runs (for example
`"/_blob/" + id`) is not rewritten and does not load from this folder.

A page in a subfolder may not show an upload that reaches it through a script, a data
file or an imported component, because those files link to `assets/` from a different folder.

## Viewing

To view a page, start a local web server in this folder (for example `python3 -I -m http.server`), then open an artboard’s `.dc.html` file through it. Opening the file directly may not work, because some browsers block its scripts.

## Left out of this export

The export never includes hidden files (files whose names start with a dot) or
files the editor keeps for its own use.
