// NusaStat views: one render function per page. Each view returns HTML and
// a draw() that paints its charts after the HTML is in the page, so the
// router in main.js stays small and each page's job is in one place.
import {
  COUNTRY, HEADLINE, GDP_SERIES, INFLATION_SERIES, UNEMPLOYMENT_SERIES,
  SECTORS, TRADE, POPULATION_SERIES, AGE_PYRAMID, AGE_GROUPS,
  LIFE_EXPECTANCY_SERIES, HEALTH, EDUCATION, ENROLMENT_SERIES,
  PROVINCES, RELEASES, SOURCES,
} from './data.js';
import { lineChart, barChart, hbarChart, pyramidChart } from './charts.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function kpiCard(item) {
  return `<article class="kpi"><p class="kpi-label">${esc(item.label)}</p>`
    + `<p class="kpi-value">${esc(item.value)}</p>`
    + `<p class="kpi-change">${esc(item.change)}</p>`
    + `<p class="kpi-source">${esc(item.source)} · ${esc(item.note)}</p></article>`;
}

function panel(title, source, inner, extra = '') {
  return `<section class="panel ${extra}"><header class="panel-head"><h2>${esc(title)}</h2>`
    + `<p class="source">Source: ${esc(source)}</p></header>${inner}</section>`;
}

function figureTable(rows, head) {
  const body = rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
  return `<table class="figures"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
}

function topProvinces(n) {
  return [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, n);
}

// ---- Overview -------------------------------------------------------------
export function overviewView() {
  const totalPop = PROVINCES.reduce((sum, p) => sum + p.pop, 0);
  const gdpRows = GDP_SERIES.slice(-6).map((d) => [String(d.year), '$' + d.gdp.toLocaleString('en-US') + 'bn', d.growth.toFixed(1) + '%']);
  const releases = RELEASES.map((r) => `<li><span class="release-date">${esc(r.date)}</span><span class="release-tag">${esc(r.tag)}</span> ${esc(r.title)}</li>`).join('');
  return {
    title: `${COUNTRY.name} in numbers`,
    lead: `A plain-language portrait of ${COUNTRY.name} — ${totalPop.toFixed(1)} million people in ${COUNTRY.provinces} provinces — built from the latest official releases. Every figure names its source and year.`,
    html: `
      <div class="kpi-grid">${HEADLINE.map(kpiCard).join('')}</div>
      <div class="grid-2">
        ${panel('Economy: GDP, 2015–2024', 'World Bank, World Development Indicators',
          `<canvas id="chart-gdp" role="img" aria-label="Line chart of GDP in current US dollars, 2015 to 2024"></canvas>
           <p class="chart-note">GDP rose from $861bn in 2015 to $1,396bn in 2024, dipping only in the pandemic year 2020.</p>`)}
        ${panel('People: age pyramid, 2024', 'BPS / UN World Population Prospects 2024',
          `<canvas id="chart-pyramid" role="img" aria-label="Population pyramid by five-year age band, 2024"></canvas>
           <p class="chart-note">A young country: a quarter of the population is under 15 and the median age is about 30.</p>`)}
      </div>
      <div class="grid-2">
        ${panel('Biggest provinces by population', 'BPS mid-year estimate, 2024',
          `<canvas id="chart-provinces" role="img" aria-label="Bar chart of the eight largest provinces by population"></canvas>`)}
        <section class="panel"><header class="panel-head"><h2>Latest releases</h2>
          <p class="source">NusaStat release calendar</p></header>
          <ul class="releases">${releases}</ul>
          <p class="chart-note">New figures land here as the statistical office publishes them.</p></section>
      </div>
      ${panel('GDP at a glance', 'World Bank, 2024',
        figureTable(gdpRows, ['Year', 'GDP (current US$)', 'Growth']))}
      <p class="page-foot">Figures are rounded official estimates. <a href="#/sources">See sources and method →</a></p>`,
    draw() {
      lineChart(document.getElementById('chart-gdp'),
        GDP_SERIES.map((d) => ({ x: d.year, y: d.gdp })), { unit: 'US$ bn' });
      pyramidChart(document.getElementById('chart-pyramid'), AGE_PYRAMID);
      hbarChart(document.getElementById('chart-provinces'),
        topProvinces(8).map((p) => ({ label: p.name, value: p.pop })),
        { format: (v) => v.toFixed(1) + 'm', labelWidth: 130 });
    },
  };
}

// ---- Population -----------------------------------------------------------
export function populationView() {
  const groups = AGE_GROUPS.map((g) => `<article class="stat-card"><p class="stat-value">${g.share.toFixed(1)}%</p><p class="stat-label">${esc(g.group)}</p><p class="stat-note">${esc(g.note)}</p></article>`).join('');
  return {
    title: 'Population',
    lead: 'How many people live in Indonesia, how old they are, and where they live — from the 2024 mid-year estimates.',
    html: `
      <div class="stat-row">${groups}</div>
      <div class="grid-2">
        ${panel('Population, 2015–2024', 'BPS mid-year estimates',
          `<canvas id="chart-pop" role="img" aria-label="Line chart of population in millions, 2015 to 2024"></canvas>
           <p class="chart-note">The population grows by about 2.3 million people a year — roughly 0.8%.</p>`)}
        ${panel('Age pyramid, 2024', 'BPS / UN World Population Prospects 2024',
          `<canvas id="chart-pyramid2" role="img" aria-label="Population pyramid by five-year age band, 2024"></canvas>
           <p class="chart-note">Shares of the total population; bands are five years wide.</p>`)}
      </div>
      ${panel('Population by province', 'BPS mid-year estimate, 2024',
        `<p class="chart-note">Java holds 56% of the population on 7% of the land. <a href="#/regions">Search and sort all 38 provinces →</a></p>`
        + figureTable(topProvinces(10).map((p) => [p.name, p.pop.toFixed(2) + 'm', Math.round((p.pop * 1e6) / p.area).toLocaleString('en-US') + ' /km²']),
          ['Province', 'Population', 'Density']))}`,
    draw() {
      lineChart(document.getElementById('chart-pop'),
        POPULATION_SERIES.map((d) => ({ x: d.year, y: d.value })), { unit: 'millions' });
      pyramidChart(document.getElementById('chart-pyramid2'), AGE_PYRAMID);
    },
  };
}

// ---- Economy --------------------------------------------------------------
export function economyView() {
  const sectorRows = SECTORS.map((s) => [s.name, s.share.toFixed(1) + '%']);
  const partnerRows = TRADE.topPartners.map((p) => [p.name, p.share.toFixed(1) + '% of exports']);
  const exportRows = TRADE.topExports.map((p) => [p.name, p.share.toFixed(1) + '% of exports']);
  return {
    title: 'Economy',
    lead: 'Output, prices, jobs and trade. GDP grew 5.0% in 2024; inflation fell to 1.6% — the lowest in a decade.',
    html: `
      <div class="stat-row stat-row-4">
        <article class="stat-card"><p class="stat-value">$1,396bn</p><p class="stat-label">GDP, 2024</p><p class="stat-note">World Bank, current US$</p></article>
        <article class="stat-card"><p class="stat-value">5.03%</p><p class="stat-label">Real GDP growth, 2024</p><p class="stat-note">BPS</p></article>
        <article class="stat-card"><p class="stat-value">1.57%</p><p class="stat-label">Inflation, 2024</p><p class="stat-note">BPS, consumer prices</p></article>
        <article class="stat-card"><p class="stat-value">$31.0bn</p><p class="stat-label">Trade surplus, 2024</p><p class="stat-note">BPS / Ministry of Trade</p></article>
      </div>
      <div class="grid-2">
        ${panel('GDP, 2015–2024', 'World Bank, World Development Indicators',
          `<canvas id="chart-gdp2" role="img" aria-label="Line chart of GDP in current US dollars, 2015 to 2024"></canvas>
           <p class="chart-note">The 2020 dip is the pandemic recession; growth returned to about 5% a year from 2022.</p>`)}
        ${panel('What the economy makes: GDP by sector, 2024', 'BPS',
          `<canvas id="chart-sectors" role="img" aria-label="Horizontal bar chart of GDP shares by sector, 2024"></canvas>`)}
      </div>
      <div class="grid-2">
        ${panel('Inflation, 2015–2024', 'BPS, consumer price index',
          `<canvas id="chart-inflation" role="img" aria-label="Line chart of annual inflation, 2015 to 2024"></canvas>
           <p class="chart-note">The 2022 spike followed the fuel-price adjustment; inflation was back under 2% by 2024.</p>`)}
        ${panel('Unemployment, 2015–2025', 'BPS Sakernas',
          `<canvas id="chart-unemp" role="img" aria-label="Line chart of the open unemployment rate, 2015 to 2025"></canvas>
           <p class="chart-note">Unemployment peaked at 7.1% in 2020 and fell to 4.8% by February 2025.</p>`)}
      </div>
      <div class="grid-2">
        ${panel('Where exports go, 2024', 'BPS / Ministry of Trade',
          figureTable(partnerRows, ['Partner', 'Share']))}
        ${panel('What Indonesia sells, 2024', 'BPS / Ministry of Trade',
          figureTable(exportRows, ['Product group', 'Share']))}
      </div>
      <p class="page-foot">Exports $264.7bn · imports $233.7bn · surplus $31.0bn (2024). <a href="#/sources">See sources →</a></p>`,
    draw() {
      lineChart(document.getElementById('chart-gdp2'),
        GDP_SERIES.map((d) => ({ x: d.year, y: d.gdp })), { unit: 'US$ bn' });
      hbarChart(document.getElementById('chart-sectors'),
        SECTORS.map((s) => ({ label: s.name, value: s.share })),
        { format: (v) => v.toFixed(1) + '%', labelWidth: 200 });
      lineChart(document.getElementById('chart-inflation'),
        INFLATION_SERIES.map((d) => ({ x: d.year, y: d.value })), { unit: '%', color: '#e8a33d' });
      lineChart(document.getElementById('chart-unemp'),
        UNEMPLOYMENT_SERIES.map((d) => ({ x: d.year, y: d.value })), { unit: '%' });
    },
  };
}

// ---- Health ----------------------------------------------------------------
export function healthView() {
  const cards = HEALTH.map((h) => `<article class="stat-card"><p class="stat-value">${esc(h.value)}</p><p class="stat-label">${esc(h.label)}</p><p class="stat-note">${esc(h.note)}</p><p class="kpi-source">${esc(h.source)}</p></article>`).join('');
  return {
    title: 'Health',
    lead: 'How long Indonesians live and how healthy children are — and the services behind those numbers.',
    html: `
      <div class="stat-row stat-row-4">${cards}</div>
      ${panel('Life expectancy at birth, 2015–2024', 'BPS',
        `<canvas id="chart-life" role="img" aria-label="Line chart of life expectancy at birth, 2015 to 2024"></canvas>
         <p class="chart-note">Life expectancy rose 3.3 years in a decade, from 70.9 in 2015 to 74.2 in 2024. Women live about four years longer than men.</p>`)}
      ${panel('What to read into these numbers', 'Sources on the Sources page',
        `<ul class="notes">
          <li><strong>Stunting fell</strong> from 21.6% in 2022 to 19.8% in 2024 (SSGI), but one child in five is still stunted.</li>
          <li><strong>Immunisation</strong> covers 93% of toddlers with the complete basic schedule — short of the 95% target.</li>
          <li><strong>Maternal mortality</strong> (173 per 100,000 live births, 2020) remains high for the region and is the health system's sharpest gap.</li>
          <li><strong>Doctors are scarce</strong> outside Java: 0.7 per 1,000 people nationally, against 1.5 or more in the region's richer economies.</li>
        </ul>`)}`,
    draw() {
      lineChart(document.getElementById('chart-life'),
        LIFE_EXPECTANCY_SERIES.map((d) => ({ x: d.year, y: d.value })), { unit: 'years' });
    },
  };
}

// ---- Education -------------------------------------------------------------
export function educationView() {
  const cards = EDUCATION.map((e) => `<article class="stat-card"><p class="stat-value">${esc(e.value)}</p><p class="stat-label">${esc(e.label)}</p><p class="stat-note">${esc(e.note)}</p><p class="kpi-source">${esc(e.source)}</p></article>`).join('');
  return {
    title: 'Education',
    lead: 'Nearly every child starts school; the drop-off comes later. Enrolment is near-universal in primary school and falls to two-thirds by senior secondary.',
    html: `
      <div class="stat-row stat-row-4">${cards}</div>
      ${panel('Net enrolment by level', 'BPS, 2024 (tertiary: 2023)',
        `<canvas id="chart-enrol" role="img" aria-label="Bar chart of net enrolment by school level"></canvas>
         <p class="chart-note">The gap between primary (97.9%) and senior secondary (66.8%) enrolment is the system's biggest leak — most of it in rural areas and poorer households.</p>`)}`,
    draw() {
      barChart(document.getElementById('chart-enrol'),
        ENROLMENT_SERIES.map((e) => ({ label: e.level, value: e.value })),
        { format: (v) => v.toFixed(1) + '%' });
    },
  };
}

// ---- Regions ----------------------------------------------------------------
// Searchable, sortable table of all 38 provinces. State lives in main.js;
// this view only renders the shell and hands back a table body to fill.
export function regionsView() {
  return {
    title: 'Regions',
    lead: 'All 38 provinces, side by side. Search by name, sort any column, and tap a row for the province in detail.',
    html: `
      <div class="toolbar">
        <label class="search-label" for="region-search">Search provinces</label>
        <input id="region-search" type="search" placeholder="Type a province name, e.g. Bali" autocomplete="off">
        <span id="region-count" class="count" aria-live="polite"></span>
      </div>
      <div class="table-wrap">
        <table class="figures sortable">
          <thead><tr>
            <th><button data-sort="name" type="button">Province</button></th>
            <th><button data-sort="pop" type="button">Population (m)</button></th>
            <th><button data-sort="area" type="button">Area (km²)</button></th>
            <th><button data-sort="density" type="button">Density (/km²)</button></th>
            <th><button data-sort="gdpPc" type="button">GRDP per capita (US$)</button></th>
          </tr></thead>
          <tbody id="region-rows"></tbody>
        </table>
      </div>
      <p class="chart-note" id="region-detail">Tap a row to see that province's figures here.</p>
      <p class="page-foot">Population: BPS mid-year estimate, 2024 · Area: BPS · GRDP per capita: BPS, current US$, rounded. <a href="#/sources">See sources →</a></p>`,
    draw() {},
  };
}

export function regionRows(provinces) {
  return provinces.map((p) => {
    const density = Math.round((p.pop * 1e6) / p.area);
    return `<tr data-name="${esc(p.name)}"><td>${esc(p.name)}</td><td>${p.pop.toFixed(2)}</td>`
      + `<td>${p.area.toLocaleString('en-US')}</td><td>${density.toLocaleString('en-US')}</td>`
      + `<td>$${p.gdpPc.toLocaleString('en-US')}</td></tr>`;
  }).join('');
}

export function regionDetail(province) {
  const density = Math.round((province.pop * 1e6) / province.area);
  const share = ((province.pop / PROVINCES.reduce((s, p) => s + p.pop, 0)) * 100).toFixed(1);
  return `<strong>${esc(province.name)}</strong> — ${province.pop.toFixed(2)} million people `
    + `(${share}% of Indonesia), ${province.area.toLocaleString('en-US')} km², `
    + `${density.toLocaleString('en-US')} people per km², GRDP per capita $${province.gdpPc.toLocaleString('en-US')} (2024).`;
}

// ---- Sources ---------------------------------------------------------------
export function sourcesView() {
  const items = SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong> — ${esc(s.detail)} <span class="source-domain">${esc(s.url)}</span></li>`).join('');
  return {
    title: 'Sources & method',
    lead: 'Where every number comes from, and what we did with it.',
    html: `
      ${panel('Sources', 'Listed in the order the site uses them',
        `<ol class="sources-list">${items}</ol>`)}
      ${panel('Method', 'How the figures were prepared',
        `<ul class="notes">
          <li>Figures are <strong>rounded official estimates</strong> as published for the year shown; later revisions by the source may differ slightly.</li>
          <li>Provincial populations are BPS mid-year estimates for 2024 and sum to 283.5 million, matching the national estimate.</li>
          <li>US-dollar figures use the source's own conversion; GRDP per capita is rounded to the nearest $100.</li>
          <li>Charts are drawn from the same data files as the tables, so a figure and its chart can never disagree.</li>
          <li>NusaStat is an independent presentation of public statistics. It is not affiliated with BPS, the World Bank or the United Nations.</li>
        </ul>`)}
      ${panel('Cite this site', 'Suggested citation',
        `<p class="citation">NusaStat (2026). <em>Indonesia in Numbers.</em> Figures compiled from BPS — Statistics Indonesia, the World Bank and the United Nations. Accessed November 2026.</p>`)}`,
    draw() {},
  };
}

export const ROUTES = {
  '/': overviewView,
  '/population': populationView,
  '/economy': economyView,
  '/health': healthView,
  '/education': educationView,
  '/regions': regionsView,
  '/sources': sourcesView,
};

export const NAV = [
  { path: '#/', label: 'Overview' },
  { path: '#/population', label: 'Population' },
  { path: '#/economy', label: 'Economy' },
  { path: '#/health', label: 'Health' },
  { path: '#/education', label: 'Education' },
  { path: '#/regions', label: 'Regions' },
  { path: '#/sources', label: 'Sources' },
];
