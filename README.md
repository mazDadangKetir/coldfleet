# ColdFleet — Cold-Chain Fleet Dashboard HTML Template

A responsive dashboard template for cold-chain logistics: pharmaceutical and frozen-goods fleets that must prove temperature compliance. Now with **13 pages**, a persistent **light / dark mode**, and **in-template documentation** (Getting Started, Elements, Icons, Typography & Colors).

**Live demo:** https://mazdadangketir.github.io/coldfleet/

## Pages (13)

- **Fleet Telemetry** — KPI cards, live GPS map with road-following route, multi-zone temperature chart, fleet table
- **GPS Live Route** — full-screen map with travelled/remaining route
- **e-PoD & Dispatch** — four-stage shipment kanban + excursion log
- **Public Waybill Tracker** — customer tracking portal with live position map and temperature timeline
- **Vehicle List** — 32 reefer units, search, status filter, pagination
- **Reports** — weekly compliance vs 98% GDP target, excursions by cause, zone compliance, print-friendly
- **Settings** — fleet profile, temperature thresholds, alert notifications, appearance
- **Sign In** — branded login with password visibility toggle
- **404** — not-found page
- **Getting Started** — installation, folder structure, Node.js starter, rebranding, replacing demo data, credits
- **Elements** — live showcase of buttons, badges, KPI cards, tables, forms, modal, alerts, progress, tabs, dropdowns
- **Icons** — searchable gallery of the bundled Bootstrap Icons, click-to-copy class names
- **Typography & Colors** — Plus Jakarta Sans type scale and brand/semantic palette with click-to-copy hex codes

## What's inside

```
ColdFleet/
├── HTML/                  Static HTML version — open and use, no build step
│   ├── index.html               Fleet Telemetry dashboard
│   ├── fleet-tracking.html      GPS Live Route map
│   ├── shipment-kanban.html     e-PoD & Dispatch kanban
│   ├── tracking-portal.html     Public Waybill Tracker
│   ├── vehicle-list.html        Vehicle list (search / filter / pagination)
│   ├── reports.html             Compliance reports
│   ├── settings.html            Settings
│   ├── login.html               Sign-in page (demo)
│   ├── getting-started.html     In-template guide
│   ├── elements.html            Component showcase
│   ├── icons.html               Icon gallery
│   ├── typography-colors.html   Type scale & color palette
│   ├── 404.html                 Not-found page
│   └── assets/                  CSS + JS + local vendor libraries & fonts
├── NodeJS_Starter/        Express + EJS starter (mock fleet data)
├── Source_SCSS_Vite/      SCSS source + Vite build setup (all 13 pages)
└── Documentation/         Feature overview and user guide
```

## Dark mode

Every page has a topbar theme toggle. The choice is stored in `localStorage` (`coldfleet-theme`), the first visit follows `prefers-color-scheme`, and charts and the map basemap recolor automatically. Settings offers System / Light / Dark.

## No CDN required

Bootstrap 5.3, Bootstrap Icons, ApexCharts, Leaflet, and Plus Jakarta Sans are bundled locally in `assets/vendor/`. The only network requests are OpenStreetMap map tiles, with a local fallback tile if tiles cannot load.

## Notes

All demo data — drivers, waybills, temperatures, routes — is fictional sample data. No stock photos are bundled. The Node.js starter is a front-end starter with mock data, not a complete fleet backend.

## License

Havenara Commercial License — see `LICENSE.md`. Regular License: one end product. Extended License: multiple end products. Redistribution of the template source is not permitted under either license.
