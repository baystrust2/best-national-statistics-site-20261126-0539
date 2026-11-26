// NusaStat boot: hash router and the Regions page's search, sort and
// detail panel. Nothing here fetches anything: all data is already in the
// page's modules, so the site works with no network at all.
import { PROVINCES } from './data.js';
import { ROUTES, NAV, regionRows, regionDetail } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

// Regions page state: the current search text, sort key and direction.
const regionsState = { query: '', key: 'pop', dir: -1 };

function density(province) {
  return (province.pop * 1e6) / province.area;
}

function sortValue(province, key) {
  if (key === 'density') return density(province);
  return province[key];
}

function visibleProvinces() {
  const query = regionsState.query.trim().toLowerCase();
  const list = PROVINCES.filter((p) => !query || p.name.toLowerCase().includes(query));
  const { key, dir } = regionsState;
  return list.sort((a, b) => {
    const av = sortValue(a, key);
    const bv = sortValue(b, key);
    if (typeof av === 'string') return av.localeCompare(bv) * dir;
    return (av - bv) * dir;
  });
}

function renderRegions() {
  const rows = document.getElementById('region-rows');
  if (!rows) return;
  const list = visibleProvinces();
  rows.innerHTML = regionRows(list);
  const count = document.getElementById('region-count');
  count.textContent = list.length === PROVINCES.length
    ? `${PROVINCES.length} provinces`
    : `${list.length} of ${PROVINCES.length} provinces`;
  document.querySelectorAll('.sortable th button').forEach((button) => {
    const active = button.dataset.sort === regionsState.key;
    button.setAttribute('aria-sort', active ? (regionsState.dir === 1 ? 'ascending' : 'descending') : 'none');
    button.classList.toggle('sorted', active);
  });
}

function wireRegions() {
  const search = document.getElementById('region-search');
  if (!search) return;
  search.addEventListener('input', () => {
    regionsState.query = search.value;
    renderRegions();
  });
  document.querySelectorAll('.sortable th button').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.sort;
      if (regionsState.key === key) {
        regionsState.dir = -regionsState.dir;
      } else {
        regionsState.key = key;
        regionsState.dir = key === 'name' ? 1 : -1;
      }
      renderRegions();
    });
  });
  document.getElementById('region-rows').addEventListener('click', (event) => {
    const row = event.target.closest('tr');
    if (!row) return;
    const province = PROVINCES.find((p) => p.name === row.dataset.name);
    if (!province) return;
    document.getElementById('region-detail').innerHTML = regionDetail(province);
    document.querySelectorAll('#region-rows tr').forEach((r) => r.classList.remove('selected'));
    row.classList.add('selected');
  });
  renderRegions();
}

function renderNav(path) {
  nav.innerHTML = NAV.map((item) => {
    const active = item.path === `#${path}` ? ' aria-current="page"' : '';
    return `<a href="${item.path}"${active}>${item.label}</a>`;
  }).join('');
}

function route() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  const view = ROUTES[path] || ROUTES['/'];
  const page = view();
  document.title = `${page.title} · NusaStat — Indonesia in Numbers`;
  renderNav(path);
  app.innerHTML = `<header class="page-head"><h1>${page.title}</h1><p class="lead">${page.lead}</p></header>${page.html}`;
  page.draw();
  if (path === '/regions') wireRegions();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
