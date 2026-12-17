// Theme (light / dark)
// The initial theme is applied by a tiny inline script in <head> (before CSS
// paints) from localStorage 'coldfleet-theme', falling back to the operating
// system's prefers-color-scheme on the first visit. This module wires the
// topbar toggle, the Settings appearance radios, ApexCharts recoloring, and
// Leaflet tile swapping (light basemap <-> dark basemap).
const ColdTheme = (() => {
  const KEY = 'coldfleet-theme';
  const charts = []; // { chart, kind }
  const tileLayers = []; // { map, light, dark, current }

  function current() {
    return document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
  }
  function syncToggleUI(theme) {
    document.querySelectorAll('.js-theme-toggle').forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) icon.className = 'bi ' + (theme === 'dark' ? 'bi-sun' : 'bi-moon-stars');
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
    document.querySelectorAll('input[name="themePref"]').forEach(radio => {
      if (radio.value === 'system') {
        radio.checked = !localStorage.getItem(KEY);
      } else {
        radio.checked = localStorage.getItem(KEY) === radio.value;
      }
    });
  }
  function syncCharts(theme) {
    charts.forEach(({ chart }) => {
      chart.updateOptions({
        theme: { mode: theme },
        chart: { foreColor: theme === 'dark' ? '#c9d6e8' : '#373d3f' },
        tooltip: { theme }
      }, false, false);
    });
  }
  function syncTiles(theme) {
    // Basemap recoloring is handled by CSS filter on .leaflet-tile-pane.
  }
  function apply(theme, persist) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
    syncToggleUI(theme);
    syncCharts(theme);
    syncTiles(theme);
  }
  function applyPreference(pref) {
    if (pref === 'system') {
      try { localStorage.removeItem(KEY); } catch (e) {}
      apply(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', false);
    } else {
      apply(pref, true);
    }
  }
  function register(chart, kind) {
    charts.push({ chart, kind });
    chart.updateOptions({
      theme: { mode: current() },
      chart: { foreColor: current() === 'dark' ? '#c9d6e8' : '#373d3f' },
      tooltip: { theme: current() }
    }, false, false);
  }
  function init() {
    syncToggleUI(current());
    document.querySelectorAll('.js-theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => apply(current() === 'dark' ? 'light' : 'dark', true));
    });
    document.querySelectorAll('input[name="themePref"]').forEach(radio => {
      radio.addEventListener('change', () => applyPreference(radio.value));
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (!localStorage.getItem(KEY)) apply(e.matches ? 'dark' : 'light', false);
    });
    window.addEventListener('storage', e => {
      if (e.key === KEY) apply(e.newValue === 'dark' ? 'dark' : 'light', false);
    });
  }
  return { current, apply, register, init, _tileLayers: tileLayers, _syncTiles: syncTiles };
})();

// Leaflet tile helper: light basemap in light mode, dark basemap in dark
// mode. Tiles are the only network requests the template makes; every
// library, font, and image is bundled locally so the layout, charts, and
// route lines still render when tiles cannot load.
const ColdFleetMap = (() => {
  // One basemap for both themes: OpenStreetMap HOT tiles. In dark mode the
  // tile pane is recolored with a CSS filter (see app.css), so the map
  // matches the dark UI without a second tile provider or API key.
  function addTiles(map) {
    if (typeof L === 'undefined') return null;
    const vendorBase = (document.querySelector('script[src$="leaflet.js"]') || {}).src || '';
    return L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      maxZoom: 19,
      errorTileUrl: vendorBase.replace(/leaflet\.js$/, 'images/tile-fallback.png'),
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
  }
  return { addTiles };
})();

// Expose for page inline scripts (required when this file is an ES module
// in the Vite build; harmless in the classic-script builds).
window.ColdTheme = ColdTheme;
window.ColdFleetMap = ColdFleetMap;

document.addEventListener('DOMContentLoaded', () => ColdTheme.init());

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Sidebar Toggle
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('coldSidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('show');
    });
  }

  // Live Clock
  const clockEl = document.getElementById('liveClock');
  if (clockEl) {
    setInterval(() => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString('id-ID', { hour12: false }) + ' WIB';
    }, 1000);
  }

  // 1. Leaflet Interactive Fleet Map
  const mapContainer = document.getElementById('fleetLiveMap');
  if (mapContainer && typeof L !== 'undefined') {
    const map = L.map('fleetLiveMap').setView([-6.2297, 106.8295], 11);
	ColdFleetMap.addTiles(map);

    // Road-following route for TRK-801: Marunda → Cakung–Cilincing → JORR
    // southbound → Pondok Indah → Jakarta–Serpong toll → BSD. Same corridor
    // as fleet-tracking.html and tracking-portal.html, so the dashboard map
    // shows the travelled (solid) and remaining (dashed) route instead of
    // bare unit markers.
    const routePoints = [
      [-6.1095, 106.9433], [-6.1240, 106.9390], [-6.1430, 106.9340],
      [-6.1620, 106.9290], [-6.1790, 106.9210], [-6.1930, 106.9080],
      [-6.2070, 106.8930], [-6.2220, 106.8810], [-6.2380, 106.8760],
      [-6.2560, 106.8730], [-6.2730, 106.8640], [-6.2880, 106.8500],
      [-6.2960, 106.8320], [-6.2980, 106.8100], [-6.2940, 106.7880],
      [-6.2900, 106.7640], [-6.2880, 106.7380], [-6.2890, 106.7120],
      [-6.2920, 106.6880], [-6.2960, 106.6650]
    ];
    const truckIndex = 11; // TRK-801 currently on the JORR south segment
    L.polyline(routePoints.slice(0, truckIndex + 1), { color: '#0284c7', weight: 5 }).addTo(map);
    L.polyline(routePoints.slice(truckIndex), { color: '#0284c7', weight: 5, dashArray: '8 8', opacity: 0.65 }).addTo(map);
    L.marker(routePoints[0]).addTo(map).bindPopup('<b>Marunda Warehouse</b><br>Departure hub');
    L.marker(routePoints[routePoints.length - 1]).addTo(map).bindPopup('<b>BSD Retail</b><br>Destination — ETA 16:30 WIB');
    map.fitBounds(L.latLngBounds(routePoints), { padding: [30, 30] });

    // Reefer Truck Markers — TRK-801 sits on the route at its current
    // position; the other units keep their city positions.
    const trucks = [
      { id: 'TRK-801', name: 'Thermo King V-500 (Vaksin Bio Farma)', lat: routePoints[truckIndex][0], lng: routePoints[truckIndex][1], temp: '-21.4°C', status: 'Reefer Optimal — JORR South, 62 km/h' },
      { id: 'TRK-802', name: 'Carrier Transicold (Dairy & Meat)', lat: -6.2412, lng: 106.8123, temp: '+2.8°C', status: 'Reefer Optimal' },
      { id: 'TRK-805', name: 'Mitsu Diesel Reefer (Fresh Salmon)', lat: -6.1754, lng: 106.8272, temp: '+6.1°C', status: 'Door Open' }
    ];
    trucks.forEach(t => {
      const marker = L.marker([t.lat, t.lng]).addTo(map);
      marker.bindPopup(`<b>${t.id}</b><br>${t.name}<br><b>Cargo Temperature:</b> <span style="color:#0284c7;font-weight:bold;">${t.temp}</span><br>Status: ${t.status}`);
    });
  }

  // Kanban badge sync: badge text always equals the number of cards shown.
  document.querySelectorAll('[data-kanban-col]').forEach(col => {
    const badge = col.querySelector('.js-card-count');
    if (badge) badge.textContent = col.querySelectorAll('.shipment-card').length;
  });

  // 2. ApexCharts: Temperature Stability Multi-Zone
  const chartEl = document.querySelector("#tempStabilityChart");
  if (chartEl && typeof ApexCharts !== 'undefined') {
    // Realistic sensor traces: clear compressor-cycle undulation instead of
    // near-flat lines. Frozen zone swings ±1–2°C around −20.4°C and the
    // chilled zone ±0.8–1.5°C around +2.9°C, always inside the displayed
    // standard targets (−22…−18°C and +2…+6°C). Each zone gets its own
    // axis so the fluctuation stays visible and honestly scaled.
    const frozenData = [-20.4, -21.8, -19.7, -21.5, -18.9, -21.9, -20.1, -21.9, -19.3, -21.2, -18.7, -20.6];
    const chilledData = [2.9, 4.3, 2.3, 4.4, 2.5, 4.0, 2.1, 4.2, 2.7, 4.4, 2.4, 3.5];
    const tempChart = new ApexCharts(chartEl, {
      series: [
        { name: 'Zone 1: Frozen Compartment (-20°C Target)', data: frozenData },
        { name: 'Zone 2: Chilled Compartment (+3°C Target)', data: chilledData }
      ],
      chart: {
        type: 'line',
        height: 290,
        toolbar: { show: false },
        animations: { enabled: true, easing: 'easeinout', speed: 600 }
      },
      stroke: { curve: 'smooth', width: 2.5 },
      markers: { size: 3 },
      colors: ['#0ea5e9', '#f59e0b'],
      xaxis: { categories: ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'] },
      yaxis: [
        {
          min: -23, max: -17, tickAmount: 6,
          title: { text: 'Frozen Zone (°C)' },
          labels: { formatter: val => val.toFixed(0) + '°C' }
        },
        {
          opposite: true, min: 0, max: 6, tickAmount: 6,
          title: { text: 'Chilled Zone (°C)' },
          labels: { formatter: val => val.toFixed(0) + '°C' }
        }
      ],
      tooltip: { theme: ColdTheme.current(), y: { formatter: val => `${val}°C` } }
    });
    tempChart.render();
    ColdTheme.register(tempChart, 'temp');

    // Live drift so the trace behaves like a real sensor feed: wider steps
    // keep the undulation visible, clamped inside the displayed standard
    // targets (−22…−18°C frozen, +2…+6°C chilled).
    setInterval(() => {
      const drift = (last, base, step, min, max) => {
        const next = last + (Math.random() - 0.5) * step + (base - last) * 0.12;
        return Math.round(Math.max(min, Math.min(max, next)) * 10) / 10;
      };
      frozenData.push(drift(frozenData[frozenData.length - 1], -20.4, 1.8, -21.9, -18.6)); frozenData.shift();
      chilledData.push(drift(chilledData[chilledData.length - 1], 2.9, 1.4, 2.1, 4.5)); chilledData.shift();
      tempChart.updateSeries([
        { name: 'Zone 1: Frozen Compartment (-20°C Target)', data: frozenData },
        { name: 'Zone 2: Chilled Compartment (+3°C Target)', data: chilledData }
      ]);
    }, 4000);
  }
});
