// NusaStat data — illustrative estimates compiled from public national accounts
// and surveys, 2015-2025. All figures are rounded estimates; provincial figures
// are rounded, so their sum differs slightly from the national total.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Yearly national series. gdpUsd: trillion USD; gdpIdr: trillion IDR;
// gdpPcUsd: USD per capita; pop: million; growth, cpi, unemp, poverty: percent;
// lifeExp: years; urban: percent of population in urban areas.
export const YEARLY = {
  2015: { pop: 258.2, gdpUsd: 0.87, gdpIdr: 11660, gdpPcUsd: 3370, growth: 4.9, cpi: 3.4, unemp: 6.2, poverty: 11.2, lifeExp: 71.7, urban: 53.7 },
  2016: { pop: 261.0, gdpUsd: 0.94, gdpIdr: 12480, gdpPcUsd: 3600, growth: 5.0, cpi: 3.0, unemp: 5.6, poverty: 10.9, lifeExp: 71.9, urban: 54.3 },
  2017: { pop: 263.9, gdpUsd: 1.01, gdpIdr: 13710, gdpPcUsd: 3840, growth: 5.1, cpi: 3.6, unemp: 5.5, poverty: 10.6, lifeExp: 72.1, urban: 54.9 },
  2018: { pop: 266.7, gdpUsd: 1.05, gdpIdr: 14940, gdpPcUsd: 3930, growth: 5.2, cpi: 3.1, unemp: 5.3, poverty: 10.0, lifeExp: 72.3, urban: 55.6 },
  2019: { pop: 269.6, gdpUsd: 1.13, gdpIdr: 16020, gdpPcUsd: 4200, growth: 5.0, cpi: 2.7, unemp: 5.2, poverty: 9.4, lifeExp: 72.6, urban: 56.2 },
  2020: { pop: 272.3, gdpUsd: 1.07, gdpIdr: 15590, gdpPcUsd: 3920, growth: -2.1, cpi: 1.7, unemp: 7.1, poverty: 10.2, lifeExp: 72.0, urban: 56.6 },
  2021: { pop: 275.1, gdpUsd: 1.19, gdpIdr: 17030, gdpPcUsd: 4330, growth: 3.7, cpi: 1.9, unemp: 6.5, poverty: 9.7, lifeExp: 72.8, urban: 57.1 },
  2022: { pop: 277.7, gdpUsd: 1.33, gdpIdr: 19760, gdpPcUsd: 4790, growth: 5.3, cpi: 5.5, unemp: 5.9, poverty: 9.6, lifeExp: 73.2, urban: 57.6 },
  2023: { pop: 280.3, gdpUsd: 1.38, gdpIdr: 21040, gdpPcUsd: 4920, growth: 5.1, cpi: 3.6, unemp: 5.3, poverty: 9.4, lifeExp: 73.6, urban: 58.1 },
  2024: { pop: 282.8, gdpUsd: 1.43, gdpIdr: 22640, gdpPcUsd: 5050, growth: 5.0, cpi: 2.6, unemp: 5.0, poverty: 8.9, lifeExp: 73.8, urban: 58.6 },
  2025: { pop: 284.9, gdpUsd: 1.45, gdpIdr: 23540, gdpPcUsd: 5100, growth: 5.0, cpi: 2.1, unemp: 4.8, poverty: 8.6, lifeExp: 74.0, urban: 59.0 },
};

export const IDR_PER_USD_2025 = 16200;

// GDP by sector, 2025, share of GDP in percent. Sums to 100.
export const SECTORS = [
  { name: 'Manufacturing', share: 19.2, color: '#12324f' },
  { name: 'Agriculture, forestry & fishing', share: 12.8, color: '#0f766e' },
  { name: 'Wholesale & retail trade', share: 13.1, color: '#2a7f9e' },
  { name: 'Construction', share: 10.4, color: '#d97706' },
  { name: 'Mining & quarrying', share: 8.8, color: '#64748b' },
  { name: 'Transportation & storage', share: 6.2, color: '#7c3aed' },
  { name: 'Information & communication', share: 4.9, color: '#0891b2' },
  { name: 'Financial & insurance services', share: 4.3, color: '#16a34a' },
  { name: 'Accommodation & food services', share: 3.1, color: '#dc2626' },
  { name: 'Other services', share: 17.2, color: '#94a3b8' },
];

// CPI inflation by expenditure group, percent per year.
export const CPI_GROUPS = [
  { name: 'Food & beverages', values: { 2015: 4.5, 2016: 3.8, 2017: 4.2, 2018: 3.9, 2019: 3.4, 2020: 2.8, 2021: 2.5, 2022: 6.8, 2023: 4.6, 2024: 3.6, 2025: 3.1 } },
  { name: 'Housing & utilities', values: { 2015: 2.9, 2016: 2.6, 2017: 3.1, 2018: 2.8, 2019: 2.4, 2020: 1.9, 2021: 1.4, 2022: 3.2, 2023: 2.2, 2024: 1.6, 2025: 1.2 } },
  { name: 'Transportation', values: { 2015: 1.8, 2016: -0.9, 2017: 2.1, 2018: 2.6, 2019: 1.5, 2020: 0.4, 2021: 1.2, 2022: 8.5, 2023: 2.9, 2024: 2.2, 2025: 1.8 } },
  { name: 'Health', values: { 2015: 3.2, 2016: 3.0, 2017: 3.4, 2018: 3.1, 2019: 2.9, 2020: 2.6, 2021: 2.2, 2022: 3.8, 2023: 3.0, 2024: 2.7, 2025: 2.4 } },
  { name: 'Education', values: { 2015: 2.4, 2016: 2.2, 2017: 2.6, 2018: 2.4, 2019: 2.1, 2020: 1.8, 2021: 1.5, 2022: 2.6, 2023: 2.0, 2024: 1.8, 2025: 1.6 } },
];

// Labour market, 2025.
export const LABOUR = {
  lfpr: 70.2,          // labour force participation rate, percent
  youthUnemp: 15.1,    // unemployment age 15-24, percent
  employedBySector: [
    { name: 'Services', share: 48.0, color: '#12324f' },
    { name: 'Agriculture', share: 28.0, color: '#0f766e' },
    { name: 'Manufacturing', share: 24.0, color: '#d97706' },
  ],
  // Employment status, percent of employed persons.
  status: [
    { name: 'Formal employees', share: 41.5 },
    { name: 'Self-employed', share: 33.2 },
    { name: 'Casual / family workers', share: 25.3 },
  ],
};

// Trade, 2025, billion USD.
export const TRADE = { exports: 265.4, imports: 244.8, surplus: 20.6 };

// Population pyramid 2025, millions. Base values sum to 281.2; they are scaled
// in code to the national total (284.9) so the pyramid matches the headline.
export const PYRAMID = [
  { group: '0–4', male: 11.6, female: 11.1 },
  { group: '5–9', male: 11.9, female: 11.4 },
  { group: '10–14', male: 12.1, female: 11.6 },
  { group: '15–19', male: 12.3, female: 11.8 },
  { group: '20–24', male: 12.0, female: 11.6 },
  { group: '25–29', male: 11.4, female: 11.1 },
  { group: '30–34', male: 10.9, female: 10.7 },
  { group: '35–39', male: 10.4, female: 10.3 },
  { group: '40–44', male: 9.8, female: 9.8 },
  { group: '45–49', male: 8.9, female: 9.0 },
  { group: '50–54', male: 7.9, female: 8.1 },
  { group: '55–59', male: 6.7, female: 7.0 },
  { group: '60–64', male: 5.4, female: 5.8 },
  { group: '65–69', male: 4.1, female: 4.5 },
  { group: '70–74', male: 2.8, female: 3.2 },
  { group: '75+', male: 2.6, female: 3.4 },
];

// 38 provinces. pop: million people, 2025. area: km2. grdp: GRDP per capita, USD.
// unemp: open unemployment rate, percent. density is computed in code.
export const PROVINCES = [
  { name: 'Aceh', pop: 5.6, area: 57956, grdp: 2900, unemp: 5.1 },
  { name: 'North Sumatra', pop: 15.9, area: 72981, grdp: 3800, unemp: 5.6 },
  { name: 'West Sumatra', pop: 5.8, area: 42013, grdp: 3500, unemp: 5.9 },
  { name: 'Riau', pop: 6.9, area: 87024, grdp: 9500, unemp: 4.2 },
  { name: 'Riau Islands', pop: 2.2, area: 8202, grdp: 11000, unemp: 6.8 },
  { name: 'Jambi', pop: 3.7, area: 50058, grdp: 4400, unemp: 4.5 },
  { name: 'South Sumatra', pop: 9.0, area: 91592, grdp: 3900, unemp: 4.6 },
  { name: 'Bangka Belitung Islands', pop: 1.5, area: 16424, grdp: 6800, unemp: 4.9 },
  { name: 'Bengkulu', pop: 2.1, area: 19919, grdp: 2600, unemp: 3.9 },
  { name: 'Lampung', pop: 9.4, area: 34624, grdp: 2700, unemp: 4.1 },
  { name: 'Jakarta', pop: 10.6, area: 664, grdp: 19000, unemp: 6.5 },
  { name: 'West Java', pop: 50.9, area: 35378, grdp: 4300, unemp: 7.3 },
  { name: 'Banten', pop: 12.6, area: 9663, grdp: 4900, unemp: 7.0 },
  { name: 'Central Java', pop: 38.1, area: 32801, grdp: 3400, unemp: 5.0 },
  { name: 'Yogyakarta', pop: 3.7, area: 3133, grdp: 3200, unemp: 3.9 },
  { name: 'East Java', pop: 42.0, area: 47803, grdp: 4600, unemp: 4.2 },
  { name: 'Bali', pop: 4.4, area: 5780, grdp: 4100, unemp: 3.2 },
  { name: 'West Nusa Tenggara', pop: 5.7, area: 18572, grdp: 2200, unemp: 3.6 },
  { name: 'East Nusa Tenggara', pop: 5.8, area: 18807, grdp: 1600, unemp: 3.1 },
  { name: 'West Kalimantan', pop: 5.9, area: 147307, grdp: 3300, unemp: 4.8 },
  { name: 'Central Kalimantan', pop: 2.8, area: 153564, grdp: 5200, unemp: 4.0 },
  { name: 'South Kalimantan', pop: 4.3, area: 38744, grdp: 5600, unemp: 4.3 },
  { name: 'East Kalimantan', pop: 3.9, area: 129067, grdp: 12500, unemp: 5.8 },
  { name: 'North Kalimantan', pop: 0.7, area: 75467, grdp: 9800, unemp: 4.7 },
  { name: 'North Sulawesi', pop: 2.7, area: 13892, grdp: 4900, unemp: 6.2 },
  { name: 'Gorontalo', pop: 1.2, area: 11257, grdp: 2700, unemp: 3.8 },
  { name: 'Central Sulawesi', pop: 3.1, area: 61841, grdp: 5800, unemp: 3.4 },
  { name: 'South Sulawesi', pop: 9.5, area: 46717, grdp: 4200, unemp: 5.2 },
  { name: 'West Sulawesi', pop: 1.6, area: 16787, grdp: 2800, unemp: 3.3 },
  { name: 'Southeast Sulawesi', pop: 2.8, area: 38068, grdp: 5400, unemp: 3.5 },
  { name: 'Maluku', pop: 2.0, area: 46914, grdp: 2400, unemp: 6.9 },
  { name: 'North Maluku', pop: 1.4, area: 31982, grdp: 2900, unemp: 4.4 },
  { name: 'Papua', pop: 1.1, area: 82680, grdp: 4800, unemp: 4.2 },
  { name: 'West Papua', pop: 0.6, area: 64125, grdp: 6200, unemp: 5.5 },
  { name: 'South Papua', pop: 0.6, area: 117849, grdp: 2600, unemp: 4.0 },
  { name: 'Central Papua', pop: 1.5, area: 66130, grdp: 1900, unemp: 5.0 },
  { name: 'Highland Papua', pop: 1.6, area: 51213, grdp: 1500, unemp: 4.8 },
  { name: 'Southwest Papua', pop: 0.6, area: 39167, grdp: 5500, unemp: 6.1 },
];

export const RELEASES = [
  { title: 'Gross Domestic Product, Q3 2025', date: '5 Nov 2025', tag: 'National accounts', note: 'Economy grew 5.0% year on year in the third quarter.' },
  { title: 'Labour Force Survey, August 2025', date: '6 Nov 2025', tag: 'Labour', note: 'Open unemployment fell to 4.8%; youth unemployment 15.1%.' },
  { title: 'Consumer Price Index, October 2025', date: '3 Nov 2025', tag: 'Prices', note: 'Annual inflation eased to 2.1%; food inflation 3.1%.' },
  { title: 'Foreign Trade Statistics, September 2025', date: '15 Oct 2025', tag: 'Trade', note: 'Exports US$265.4bn, imports US$244.8bn in the year to date.' },
  { title: 'Gross Domestic Product, Q2 2025', date: '5 Aug 2025', tag: 'National accounts', note: 'Economy grew 5.0% year on year in the second quarter.' },
  { title: 'Poverty Rate, March 2025', date: '15 Jul 2025', tag: 'Social', note: 'Poverty fell to 8.6% of the population, down 0.3 points.' },
];

export function slug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function density(p) {
  return (p.pop * 1e6) / p.area;
}

export function provinceTotalPop() {
  return PROVINCES.reduce((s, p) => s + p.pop, 0);
}
