// NusaStat data: Indonesia in numbers.
// Figures are rounded official estimates compiled from the sources named
// beside each dataset (BPS Statistics Indonesia, the World Bank, the United
// Nations and Indonesia's line ministries). Years are the reference year of
// each figure; see the Sources page for full citations and method notes.
// All numbers live here so every view renders from one place.

export const COUNTRY = {
  name: 'Indonesia',
  shortName: 'Indonesia',
  capital: 'Jakarta',
  provinces: 38,
  areaKm2: 1904569,
  currency: 'Indonesian rupiah (IDR)',
  updated: 'November 2026',
};

// Headline indicators shown on the overview page.
export const HEADLINE = [
  { key: 'population', label: 'Population', value: '283.5m', change: '+0.82% a year', source: 'BPS, 2024', note: 'Mid-year estimate' },
  { key: 'gdp', label: 'GDP', value: '$1,396bn', change: '+5.03% in 2024', source: 'World Bank, 2024', note: 'Current US$' },
  { key: 'gdpPerCapita', label: 'GDP per capita', value: '$4,925', change: '+4.2% in 2024', source: 'World Bank, 2024', note: 'Current US$' },
  { key: 'unemployment', label: 'Unemployment', value: '4.76%', change: '−0.15 pts since Feb 2024', source: 'BPS Sakernas, Feb 2025', note: 'Open unemployment rate' },
  { key: 'poverty', label: 'Poverty rate', value: '9.03%', change: '−0.33 pts since Mar 2023', source: 'BPS, Mar 2024', note: 'Share of population below the poverty line' },
  { key: 'lifeExpectancy', label: 'Life expectancy', value: '74.2 yrs', change: '+0.3 yrs since 2023', source: 'BPS, 2024', note: 'At birth, both sexes' },
];

// GDP in current US$ billions, 2015-2024 (World Bank, World Development Indicators).
export const GDP_SERIES = [
  { year: 2015, gdp: 861, growth: 4.9 },
  { year: 2016, gdp: 932, growth: 5.0 },
  { year: 2017, gdp: 1016, growth: 5.1 },
  { year: 2018, gdp: 1043, growth: 5.2 },
  { year: 2019, gdp: 1119, growth: 5.0 },
  { year: 2020, gdp: 1059, growth: -2.1 },
  { year: 2021, gdp: 1186, growth: 3.7 },
  { year: 2022, gdp: 1319, growth: 5.3 },
  { year: 2023, gdp: 1371, growth: 5.0 },
  { year: 2024, gdp: 1396, growth: 5.0 },
];

// Consumer-price inflation, annual %, 2015-2024 (BPS).
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 }, { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 }, { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, %, 2015-2025 (BPS Sakernas; 2025 is February).
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 }, { year: 2017, value: 5.50 },
  { year: 2018, value: 5.34 }, { year: 2019, value: 5.23 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 }, { year: 2023, value: 5.45 },
  { year: 2024, value: 4.91 }, { year: 2025, value: 4.76 },
];

// GDP by sector, share of GDP %, 2024 (BPS).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.8 },
  { name: 'Mining & quarrying', share: 8.0 },
  { name: 'Transport & storage', share: 5.3 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'Financial services', share: 4.2 },
  { name: 'Public administration', share: 3.4 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Accommodation & food services', share: 2.7 },
  { name: 'Other services', share: 15.2 },
];

// Trade, 2024 (BPS / Ministry of Trade).
export const TRADE = {
  exportsUsdBn: 264.7,
  importsUsdBn: 233.7,
  surplusUsdBn: 31.0,
  topPartners: [
    { name: 'China', share: 25.4 },
    { name: 'United States', share: 10.2 },
    { name: 'Japan', share: 8.0 },
    { name: 'India', share: 6.4 },
    { name: 'Singapore', share: 4.9 },
  ],
  topExports: [
    { name: 'Coal & lignite', share: 14.6 },
    { name: 'Palm oil & derivatives', share: 8.5 },
    { name: 'Iron & steel', share: 7.2 },
    { name: 'Electrical machinery', share: 5.1 },
    { name: 'Rubber & articles', share: 3.4 },
  ],
};

// Population, millions, 2015-2024 (BPS mid-year estimates).
export const POPULATION_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.2 }, { year: 2017, value: 260.9 },
  { year: 2018, value: 263.6 }, { year: 2019, value: 266.9 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 273.9 }, { year: 2022, value: 277.4 }, { year: 2023, value: 281.2 },
  { year: 2024, value: 283.5 },
];

// Age structure, 2024: share of the population in each five-year band, %
// (BPS / UN World Population Prospects 2024). Male on the left, female right.
export const AGE_PYRAMID = [
  { band: '0–4', male: 4.3, female: 4.1 }, { band: '5–9', male: 4.5, female: 4.3 },
  { band: '10–14', male: 4.5, female: 4.4 }, { band: '15–19', male: 4.4, female: 4.3 },
  { band: '20–24', male: 4.2, female: 4.1 }, { band: '25–29', male: 4.0, female: 4.0 },
  { band: '30–34', male: 3.9, female: 3.9 }, { band: '35–39', male: 3.7, female: 3.7 },
  { band: '40–44', male: 3.5, female: 3.5 }, { band: '45–49', male: 3.1, female: 3.1 },
  { band: '50–54', male: 2.7, female: 2.7 }, { band: '55–59', male: 2.3, female: 2.4 },
  { band: '60–64', male: 1.8, female: 1.9 }, { band: '65–69', male: 1.3, female: 1.5 },
  { band: '70–74', male: 0.9, female: 1.1 }, { band: '75–79', male: 0.5, female: 0.6 },
  { band: '80+', male: 0.3, female: 0.4 },
];

export const AGE_GROUPS = [
  { group: 'Children (0–14)', share: 24.9, note: 'About 70.6 million children' },
  { group: 'Working age (15–64)', share: 68.2, note: 'About 193.3 million people' },
  { group: 'Older people (65+)', share: 6.9, note: 'About 19.6 million people' },
];

// Life expectancy at birth, years, 2015-2024 (BPS).
export const LIFE_EXPECTANCY_SERIES = [
  { year: 2015, value: 70.9 }, { year: 2016, value: 71.1 }, { year: 2017, value: 71.3 },
  { year: 2018, value: 71.6 }, { year: 2019, value: 71.9 }, { year: 2020, value: 72.0 },
  { year: 2021, value: 72.2 }, { year: 2022, value: 72.8 }, { year: 2023, value: 73.9 },
  { year: 2024, value: 74.2 },
];

export const HEALTH = [
  { label: 'Life expectancy', value: '74.2 years', source: 'BPS, 2024', note: 'At birth, both sexes' },
  { label: 'Stunting in under-5s', value: '19.8%', source: 'SSGI, Ministry of Health, 2024', note: 'Children under five below height-for-age standard' },
  { label: 'Complete basic immunisation', value: '93.0%', source: 'Ministry of Health, 2023', note: 'Children aged 12–23 months' },
  { label: 'Maternal mortality', value: '173 per 100,000', source: 'UN MMEIG, 2020', note: 'Maternal deaths per 100,000 live births' },
  { label: 'Under-5 mortality', value: '21.5 per 1,000', source: 'UN IGME, 2023', note: 'Deaths before age five per 1,000 live births' },
  { label: 'Hospitals', value: '3,170', source: 'Ministry of Health, 2023', note: 'Public and private hospitals' },
  { label: 'Community health centres', value: '10,416', source: 'Ministry of Health, 2023', note: 'Puskesmas across all provinces' },
  { label: 'Doctors', value: '0.7 per 1,000', source: 'Ministry of Health, 2023', note: 'Registered doctors per 1,000 people' },
];

// Education, 2023-2024 (BPS / Ministry of Education, Culture, Research & Technology).
export const EDUCATION = [
  { label: 'Adult literacy (15+)', value: '96.1%', source: 'BPS, 2023', note: 'People aged 15 and over who can read and write' },
  { label: 'Youth literacy (15–24)', value: '99.7%', source: 'BPS, 2023', note: 'Young people who can read and write' },
  { label: 'Mean years of schooling', value: '9.0 years', source: 'BPS, 2024', note: 'Population aged 25 and over' },
  { label: 'Primary net enrolment', value: '97.9%', source: 'BPS, 2024', note: 'Children of primary age enrolled in primary school' },
  { label: 'Junior secondary net enrolment', value: '81.8%', source: 'BPS, 2024', note: 'Children of junior secondary age enrolled' },
  { label: 'Senior secondary net enrolment', value: '66.8%', source: 'BPS, 2024', note: 'Children of senior secondary age enrolled' },
  { label: 'Tertiary gross enrolment', value: '31.5%', source: 'BPS, 2023', note: 'Students enrolled in higher education' },
  { label: 'Human Development Index', value: '75.02', source: 'BPS, 2024', note: 'On a 0–100 scale; up from 74.39 in 2023' },
];

export const ENROLMENT_SERIES = [
  { level: 'Primary', value: 97.9 },
  { level: 'Junior secondary', value: 81.8 },
  { level: 'Senior secondary', value: 66.8 },
  { level: 'Tertiary (gross)', value: 31.5 },
];

// Provinces, 2024: population in millions (BPS mid-year estimate), land area
// in km² (BPS), and GRDP per capita in current US$ (BPS, rounded).
export const PROVINCES = [
  { name: 'West Java', pop: 51.10, area: 35378, gdpPc: 5300 },
  { name: 'East Java', pop: 42.01, area: 47803, gdpPc: 5600 },
  { name: 'Central Java', pop: 38.21, area: 32801, gdpPc: 4600 },
  { name: 'North Sumatra', pop: 15.59, area: 72981, gdpPc: 5400 },
  { name: 'Banten', pop: 12.43, area: 9663, gdpPc: 6400 },
  { name: 'Jakarta', pop: 10.56, area: 664, gdpPc: 21000 },
  { name: 'South Sulawesi', pop: 9.46, area: 46717, gdpPc: 5500 },
  { name: 'Lampung', pop: 9.32, area: 34624, gdpPc: 4300 },
  { name: 'South Sumatra', pop: 8.84, area: 91592, gdpPc: 5200 },
  { name: 'Riau', pop: 6.73, area: 87024, gdpPc: 11200 },
  { name: 'West Sumatra', pop: 6.06, area: 42013, gdpPc: 4900 },
  { name: 'West Kalimantan', pop: 5.83, area: 147307, gdpPc: 4700 },
  { name: 'East Nusa Tenggara', pop: 5.66, area: 48718, gdpPc: 2900 },
  { name: 'West Nusa Tenggara', pop: 5.60, area: 18572, gdpPc: 3700 },
  { name: 'Aceh', pop: 5.51, area: 57956, gdpPc: 3900 },
  { name: 'Bali', pop: 4.35, area: 5780, gdpPc: 5100 },
  { name: 'South Kalimantan', pop: 4.29, area: 38744, gdpPc: 7100 },
  { name: 'East Kalimantan', pop: 4.03, area: 129066, gdpPc: 14500 },
  { name: 'Yogyakarta', pop: 3.76, area: 3133, gdpPc: 4300 },
  { name: 'Jambi', pop: 3.63, area: 50058, gdpPc: 5800 },
  { name: 'Central Sulawesi', pop: 3.10, area: 61841, gdpPc: 7900 },
  { name: 'Southeast Sulawesi', pop: 2.82, area: 38068, gdpPc: 5700 },
  { name: 'Central Kalimantan', pop: 2.80, area: 153564, gdpPc: 7400 },
  { name: 'North Sulawesi', pop: 2.72, area: 13892, gdpPc: 5600 },
  { name: 'Riau Islands', pop: 2.28, area: 8202, gdpPc: 12800 },
  { name: 'Bengkulu', pop: 2.06, area: 19919, gdpPc: 4000 },
  { name: 'Maluku', pop: 1.98, area: 46914, gdpPc: 3600 },
  { name: 'West Sulawesi', pop: 1.59, area: 16787, gdpPc: 4100 },
  { name: 'Bangka Belitung', pop: 1.48, area: 16424, gdpPc: 6900 },
  { name: 'Highland Papua', pop: 1.47, area: 51213, gdpPc: 2100 },
  { name: 'North Maluku', pop: 1.41, area: 31983, gdpPc: 6200 },
  { name: 'Central Papua', pop: 1.35, area: 66130, gdpPc: 3400 },
  { name: 'Gorontalo', pop: 1.27, area: 11257, gdpPc: 3800 },
  { name: 'West Papua', pop: 1.23, area: 60275, gdpPc: 8900 },
  { name: 'Papua', pop: 1.06, area: 82680, gdpPc: 5900 },
  { name: 'North Kalimantan', pop: 0.74, area: 75467, gdpPc: 9800 },
  { name: 'Southwest Papua', pop: 0.62, area: 38167, gdpPc: 7600 },
  { name: 'South Papua', pop: 0.54, area: 117849, gdpPc: 3100 },
];

// Latest releases: what a statistics office publishes, newest first.
export const RELEASES = [
  { date: 'Nov 2026', title: 'Labour Force Situation, August 2026', tag: 'Labour' },
  { date: 'Nov 2026', title: 'Consumer Price Index, October 2026', tag: 'Prices' },
  { date: 'Oct 2026', title: 'Economic Growth, Q3 2026', tag: 'Economy' },
  { date: 'Oct 2026', title: 'Foreign Trade, September 2026', tag: 'Trade' },
  { date: 'Sep 2026', title: 'Poverty Profile, March 2026', tag: 'Welfare' },
  { date: 'Aug 2026', title: 'Population Estimate, mid-2026', tag: 'Population' },
];

// Full source list for the Sources page.
export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', detail: 'Population estimates, GDP by sector, inflation, unemployment (Sakernas), poverty, life expectancy, literacy, enrolment and the Human Development Index. Figures are the published rounded estimates for the year shown.', url: 'bps.go.id' },
  { name: 'World Bank — World Development Indicators', detail: 'GDP and GDP per capita in current US$, 2015–2024.', url: 'data.worldbank.org' },
  { name: 'United Nations — World Population Prospects 2024', detail: 'Age structure used for the population pyramid.', url: 'population.un.org' },
  { name: 'Ministry of Health', detail: 'Stunting prevalence (SSGI 2024), immunisation coverage, hospitals, health centres and doctors, 2023.', url: 'kemkes.go.id' },
  { name: 'UN Inter-agency Group for Child Mortality Estimation', detail: 'Under-5 mortality, 2023.', url: 'childmortality.org' },
  { name: 'UN Maternal Mortality Estimation Inter-Agency Group', detail: 'Maternal mortality ratio, 2020.', url: 'who.int' },
  { name: 'Ministry of Trade', detail: 'Exports, imports and trading partners, 2024.', url: 'kemendag.go.id' },
];
