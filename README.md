# Campus Compass 360

An accessible campus navigation and location-assistance website for Vignan’s Institute of Information Technology (VIIT), Duvvada, Visakhapatnam.

**Production site:** https://campus-compass-360.newdolphin2048.chatgpt.site

## Features

- Search campus buildings, landmarks, facilities and administrator-entered classrooms.
- Interactive 360° schematic 3D aerial campus model (orbit, tilt, zoom, fullscreen, autoplay and linked landmark selection), original official aerial map, Google Maps external directions, indicative walking-path routing and step-free route verification.
- 21 initial locations, 12 published aerial landmarks, nearby places, QR location links.
- 13 real and locally hosted official campus photographs: all 12 published aerial landmarks plus the campus overview. A responsive, rotatable 360° photo tour with landmark thumbnails, zoom, fullscreen, autoplay, an immersive WebGL photo exhibition, and a 2:1 panorama viewer.
- Visitor guide, offline code/data cache, and an administrator interface backed by Cloudflare D1.
- Public read access and owner-only database updates.

The campus model approximates the public landmark relationships from the official oblique photo, not measured building geometry or real multi-angle aerial imagery. It is rendered with Canvas 2D and does not need WebGL. The map is grounded in VIIT’s official campus explorer and public accessibility report. Internal paths are indicative, not surveyed; the photo gallery is not a continuous photographic panorama. The actual photo-sphere viewer can load a genuine 2:1 panorama locally. No verified indoor floor plans or full campus photo spheres are included. Campus photographs are optimized WebP copies of official images with the original source links retained. The rotatable gallery and immersive exhibition show separate photographs; a genuine continuous campus panorama still needs an authorized 360° camera capture.

## Build and test

Requires Node.js 20+ and npm (no dependencies required).

```sh
npm test
```

The source is in `src/` (HTML, CSS, JavaScript, data) and `worker/index.js` (Worker API).
The deterministic build bundles them into `dist/server/index.js`. D1 migrations are in `drizzle/`.

## Hosting and administration

The deployed full-stack application uses ChatGPT Sites' Cloudflare Worker runtime with D1 binding `DB`. Sites supplies authenticated user identity headers. Anonymous visitors may read public map data; shared writes require the authenticated administrator email configured in the runtime secret `CAMPUS_ADMIN_EMAIL`. Admin identity is never stored in client code. Keep that secret outside git.

`npm run build` creates the deployable Worker module and migration folder. For another hosting provider, configure equivalent server-side authentication and a D1 database (or adapt the API to the provider's database). Do not trust arbitrary client-supplied identity headers on a standalone Worker: these headers are trusted only when supplied by Sites' authentication gateway. A plain GitHub Pages setup would not run this Worker or D1 API.

The GitHub source repository is a version-control copy; the production deployment is hosted separately on Sites. A GitHub push alone does not automatically redeploy the Sites project.
