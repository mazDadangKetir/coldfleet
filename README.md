# ColdFleet — Cold-Chain Fleet Dashboard Template

A responsive HTML admin dashboard template for cold-chain fleet and reefer telemetry: live GPS fleet tracking (Leaflet + OpenStreetMap), multi-zone cargo temperature charts (ApexCharts), an e-PoD dispatch kanban, and a public waybill tracking portal.

## Pages
- `index.html` — Fleet Telemetry command center (KPIs, live map, temperature chart, fleet table)
- `fleet-tracking.html` — Full-screen GPS live route map with floating truck status card
- `shipment-kanban.html` — e-PoD dispatch kanban: Pre-Cooling, In-Transit, Unloading, Completed
- `tracking-portal.html` — Public waybill tracking portal with cold-chain timeline
- `Documentation/index.html` — Feature overview and user guide

## Stack
- Bootstrap 5.3, Bootstrap Icons, ApexCharts, Leaflet.js, Plus Jakarta Sans (Google Fonts)
- All libraries loaded from CDN; no build step. Open any `.html` file in a browser or serve the folder statically.

## License
Single-license use. See `LICENSE`.
