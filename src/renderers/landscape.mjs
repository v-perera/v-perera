const PALETTES = {
  dark: {
    bg: '#07111a', field: '#0a1b26', slab: '#122d3a', grid: '#397487', edge: '#50d5f4',
    zero: '#132f3a', base: '#0d222c', faces: ['#185363', '#167184', '#138ba0', '#12a7bd', '#4dd7ee'],
    ink: '#e7edf5', muted: '#bed0db', shadow: '#02070b', tower: '#183948', window: '#74e6f5',
  },
  light: {
    bg: '#f3f6f5', field: '#e8efee', slab: '#d7e2e1', grid: '#77999b', edge: '#087c8d',
    zero: '#aebfbd', base: '#d3e0df', faces: ['#79aeb1', '#55999e', '#338a92', '#167a84', '#086574'],
    ink: '#152c39', muted: '#3c5864', shadow: '#8da4a3', tower: '#c6dbd9', window: '#087c8d',
  },
};

const ISO = Object.freeze({ weekX: 16, weekY: -3.9, dayX: 7, dayY: 5.4, plotW: 11.6, plotD: 5.3 });
const DAY_MS = 86_400_000;
const dateAt = value => new Date(`${value}T00:00:00.000Z`);
const dayString = date => date.toISOString().slice(0, 10);

export function summarizeDays(days) {
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const activeDays = days.filter(day => day.count > 0).length;
  const peak = Math.max(0, ...days.map(day => day.count));
  const peakDates = peak ? days.filter(day => day.count === peak).map(day => day.date) : [];
  return { totalContributions: total, activeDays, busiestDayCount: peak, busiestDayDates: peakDates };
}

export function validateDataset(data, expectedMode) {
  if (!data || data.schemaVersion !== 2 || data.mode !== expectedMode) throw new Error(`Expected schema v2 ${expectedMode} data.`);
  if (!['synthetic GitHub-calendar-shaped fixture', 'GitHub profile-visible contribution calendar'].includes(data.measure)) throw new Error('Unsupported or ambiguous measure label.');
  if (!Array.isArray(data.days) || data.days.length < 1 || data.days.length > 367) throw new Error('Expected 1–367 daily records.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.periodStart) || !/^\d{4}-\d{2}-\d{2}$/.test(data.periodEnd)) throw new Error('Invalid period bounds.');
  const start = dateAt(data.periodStart), end = dateAt(data.periodEnd);
  if (Number.isNaN(start.valueOf()) || Number.isNaN(end.valueOf()) || dayString(start) !== data.periodStart || dayString(end) !== data.periodEnd || end < start) throw new Error('Invalid calendar period.');
  if (Math.round((end - start) / DAY_MS) + 1 !== data.days.length) throw new Error('Daily records must cover every date in the declared range exactly once.');
  if (data.mode === 'demo') {
    if (data.provenance?.kind !== 'synthetic-demo-fixture' || !/ILLUSTRATIVE DATA/.test(data.provenance.label ?? '')) throw new Error('Demo data must be visibly identified as synthetic.');
  } else {
    const proof = data.provenance;
    if (proof?.kind !== 'github-graphql-public-profile-calendar' || proof?.login !== 'v-perera' || proof?.calendarYear !== Number(data.periodEnd.slice(0, 4))) throw new Error('Production input must be the v-perera GraphQL profile calendar for the declared end year.');
    if (proof?.ownerApprovedProfileVisibleCounts !== true) throw new Error('Owner approval is required before collecting profile-visible contribution totals.');
    if (!['profile-public-only', 'profile-public-plus-anonymized-restricted'].includes(proof?.visibility)) throw new Error('Contribution visibility provenance must be explicit.');
    if (proof.visibility === 'profile-public-plus-anonymized-restricted' && proof.ownerApprovedAnonymizedRestrictedCounts !== true) throw new Error('Separate owner approval is required before including anonymized restricted contributions.');
    if (data.measure !== 'GitHub profile-visible contribution calendar') throw new Error('Production labels must describe profile-visible GitHub contribution credits.');
    if (!Number.isInteger(data.calendarTotal) || data.calendarTotal < 0) throw new Error('Missing GitHub calendar total.');
  }
  const dates = new Set();
  for (const [index, day] of data.days.entries()) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isSafeInteger(day.count) || day.count < 0) throw new Error('Invalid daily date or non-negative integer contribution count.');
    const parsed = dateAt(day.date);
    if (Number.isNaN(parsed.valueOf()) || dayString(parsed) !== day.date) throw new Error('Invalid calendar date.');
    const expected = new Date(start.valueOf() + index * DAY_MS);
    if (day.date !== dayString(expected)) throw new Error('Records must be contiguous and chronologically sorted.');
    if (day.date < data.periodStart || day.date > data.periodEnd) throw new Error('A record is outside the declared date range.');
    if (dates.has(day.date)) throw new Error('Duplicate daily records are not allowed.');
    dates.add(day.date);
  }
  if (data.mode === 'public' && summarizeDays(data.days).totalContributions !== data.calendarTotal) throw new Error('Daily contribution counts do not reconcile with GitHub calendar total.');
  return data;
}

const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const pts = points => points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
const project = (week, weekday, p, origin) => {
  const g = origin.geometry ?? ISO;
  return [origin.x + week * g.weekX + weekday * g.dayX, origin.y + week * g.weekY + weekday * g.dayY];
};

function isoPlot(x, y, count, peak, palette, day, geometry = ISO, maxHeight = 74) {
  const { plotW: w, plotD: d } = geometry;
  const h = peak ? count / peak * maxHeight : 0;
  const bl = [x, y], br = [x + w, y + geometry.weekY * .42], fr = [br[0] + d, br[1] + d], fl = [x + d, y + d];
  const tl = [bl[0], bl[1] - h], tr = [br[0], br[1] - h], tf = [fr[0], fr[1] - h], tfl = [fl[0], fl[1] - h];
  const shadeIndex = peak === 0 || count === 0 ? -1 : Math.min(4, Math.ceil(count / peak * 5) - 1);
  const top = shadeIndex < 0 ? palette.zero : palette.faces[shadeIndex];
  const left = shadeIndex < 0 ? palette.zero : palette.faces[Math.max(0, shadeIndex - 1)];
  const right = shadeIndex < 0 ? palette.zero : palette.faces[shadeIndex];
  const date = esc(day.date), label = `${date}: ${day.count}`;
  // Each date stays at its exact linear height. The inset footprint and split
  // faces add depth without introducing an unlabelled decorative data mark.
  const footprint = `<polygon points="${pts([bl, br, fr, fl])}" fill="${count ? palette.base : palette.zero}" stroke="${count ? palette.grid : palette.grid}" stroke-opacity="${count ? '.72' : '.5'}" stroke-width=".55"/>`;
  const shadow = h > 0 ? `<polygon points="${pts([[bl[0] + 2.4, bl[1] + 2.5], [br[0] + 2.4, br[1] + 2.5], [fr[0] + 2.4, fr[1] + 2.5], [fl[0] + 2.4, fl[1] + 2.5]])}" fill="${palette.shadow}" fill-opacity=".58"/>` : '';
  const sideL = h ? `<polygon points="${pts([bl, br, tr, tl])}" fill="${left}" stroke="${palette.shadow}" stroke-opacity=".4" stroke-width=".35"/>` : '';
  const sideR = h ? `<polygon points="${pts([br, fr, tf, tr])}" fill="${right}" stroke="${palette.shadow}" stroke-opacity=".34" stroke-width=".35"/>` : '';
  const roof = `<polygon points="${pts([tl, tr, tf, tfl])}" fill="${top}" stroke="${count ? palette.edge : palette.grid}" stroke-opacity="${count ? '.9' : '.7'}" stroke-width="${count ? '.75' : '.6'}"/>`;
  const roofLight = count ? `<path d="M${tl[0].toFixed(2)} ${tl[1].toFixed(2)}L${tr[0].toFixed(2)} ${tr[1].toFixed(2)}L${tf[0].toFixed(2)} ${tf[1].toFixed(2)}" fill="none" stroke="${palette.window}" stroke-opacity=".46" stroke-width=".65"/>` : '';
  const windowRows = h > 18 ? [.28, .56, .82].map(r => `<path d="M${(bl[0] + 2.2).toFixed(2)} ${(bl[1] - h * r).toFixed(2)}l2.1 .8m2.1-.2l1.8 .7" fill="none" stroke="${palette.window}" stroke-opacity="${r > .75 ? '.54' : '.76'}" stroke-width=".75"/>`).join('') : '';
  const edgeLight = h > 10 ? `<path d="M${tl[0].toFixed(2)} ${tl[1].toFixed(2)}L${bl[0].toFixed(2)} ${bl[1].toFixed(2)}M${tr[0].toFixed(2)} ${tr[1].toFixed(2)}L${br[0].toFixed(2)} ${br[1].toFixed(2)}" fill="none" stroke="${palette.window}" stroke-opacity=".34" stroke-width=".55"/>` : '';
  return `<g role="img" aria-label="${esc(label)}">${shadow}${footprint}${sideL}${sideR}${roof}${roofLight}${edgeLight}${windowRows}</g>`;
}

function makeSignatureTower(palette, x, y) {
  const top = y - 58;
  return `<g aria-label="Decorative VIRUNA signature pavilion; not contribution data"><title>VIRUNA/ signature pavilion — decorative, not contribution data</title>
    <path d="M${x - 32} ${y}l32-18 32 18-32 18Z" fill="${palette.slab}" stroke="${palette.edge}" stroke-opacity=".7"/>
    <path d="M${x - 19} ${y - 7}v-48l19-11 19 11v48l-19 11Z" fill="${palette.tower}" stroke="${palette.edge}" stroke-width="1.3"/>
    <path d="M${x - 19} ${top}l19-11 19 11-19 11Z" fill="${palette.faces[3]}"/><path d="M${x} ${top - 11}v70" stroke="${palette.edge}" stroke-opacity=".68"/>
    <text x="${x}" y="${y - 18}" text-anchor="middle" fill="${palette.ink}" font-family="Segoe UI,sans-serif" font-size="12" font-weight="800">V/</text>
    <path d="M${x - 11} ${y - 45}v17m22-17v17" stroke="${palette.window}" stroke-width="1.4" opacity=".8"/>
    <text x="${x}" y="${y + 35}" text-anchor="middle" fill="${palette.muted}" font-family="Segoe UI,sans-serif" font-size="8" font-weight="700" letter-spacing="1">BRAND MARK</text></g>`;
}

function monthLabels(days, origin, palette) {
  const seen = new Set(), output = [], offset = dateAt(days[0].date).getUTCDay();
  let previousYear;
  for (let i = 0; i < days.length; i++) {
    const date = dateAt(days[i].date), key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const index = offset + i, weekday = index % 7, week = Math.floor(index / 7), [x, y] = project(week, weekday, null, origin);
    const label = date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase();
    const year = date.getUTCFullYear();
    const yearMark = previousYear === undefined || year !== previousYear ? `<tspan class="year"> '${String(year).slice(-2)}</tspan>` : '';
    output.push(`<text x="${(x + 3).toFixed(1)}" y="${(y + 23).toFixed(1)}" class="month">${label}${yearMark}</text>`);
    previousYear = year;
  }
  return output.join('');
}

function dateLayout(days, origin) {
  const first = dateAt(days[0].date), offset = first.getUTCDay();
  return days.map((day, i) => {
    const index = offset + i, weekday = index % 7, week = Math.floor(index / 7);
    const [x, y] = project(week, weekday, null, origin);
    return { day, week, weekday, x, y };
  });
}

function renderMobileLandscape(data, demo, theme, palette) {
  const stats = summarizeDays(data.days), step = 148, geometry = { weekX: 17, weekY: -3, dayX: 5.7, dayY: 5.1, plotW: 11.8, plotD: 4.6 };
  const sections = [];
  const quarterGroups = new Map();
  for (const day of data.days) {
    const date = dateAt(day.date), quarter = Math.floor(date.getUTCMonth() / 3) + 1;
    const key = `${date.getUTCFullYear()}-Q${quarter}`;
    if (!quarterGroups.has(key)) quarterGroups.set(key, { year: date.getUTCFullYear(), quarter, days: [] });
    quarterGroups.get(key).days.push(day);
  }
  for (const [sectionIndex, group] of [...quarterGroups.values()].entries()) {
    const quarterDays = group.days;
    const first = dateAt(quarterDays[0].date), offset = first.getUTCDay(), origin = { x: 64, y: 150 + sectionIndex * step, geometry };
    const placed = quarterDays.map((day, index) => {
      const position = offset + index, weekday = position % 7, week = Math.floor(position / 7);
      const [x, y] = project(week, weekday, null, origin);
      return { day, week, weekday, x, y };
    });
    const maxWeek = Math.max(...placed.map(value => value.week));
    const corners = [project(0, 0, null, origin), project(maxWeek + 1, 0, null, origin), project(maxWeek + 1, 7, null, origin), project(0, 7, null, origin)];
    const base = `<polygon points="${pts(corners)}" fill="${palette.slab}" stroke="${palette.grid}" stroke-width=".8"/>`;
    const plots = placed.map(entry => isoPlot(entry.x, entry.y, entry.day.count, stats.busiestDayCount, palette, entry.day, geometry, 26)).join('');
    const months = [], seenMonths = new Set();
    for (let index = 0; index < quarterDays.length; index++) {
      const month = dateAt(quarterDays[index].date).getUTCMonth();
      if (seenMonths.has(month)) continue;
      seenMonths.add(month);
      const position = offset + index, week = Math.floor(position / 7), weekday = position % 7, [x, y] = project(week, weekday, null, origin);
      const name = dateAt(quarterDays[index].date).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase();
      months.push(`<text x="${(x + 2).toFixed(1)}" y="${173 + sectionIndex * step}" class="mobile-month">${name}</text>`);
    }
    const monthRange = [
      first.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase(),
      dateAt(quarterDays.at(-1).date).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase(),
    ];
    const rangeLabel = monthRange[0] === monthRange[1] ? monthRange[0] : `${monthRange[0]} — ${monthRange[1]}`;
    sections.push(`<g aria-label="Quarter ${group.quarter} ${group.year}, ${rangeLabel}"><text x="48" y="${120 + sectionIndex * step}" class="quarter">Q${group.quarter} ${group.year} <tspan>${rangeLabel}</tspan></text>${base}${plots}${months.join('')}</g>`);
  }
  const title = demo ? 'ILLUSTRATIVE DATA · NOT ACCOUNT ACTIVITY' : 'VIRUNA/ CONTRIBUTION CITY';
  const visibility = demo ? 'SYNTHETIC CALENDAR-SHAPED FIXTURE' : 'BASED ON GITHUB PROFILE CONTRIBUTION ACTIVITY';
  const busiestDate = stats.busiestDayDates[0] ? dateAt(stats.busiestDayDates[0]).toLocaleString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).toUpperCase() : 'NO ACTIVITY';
  const legendY = step * quarterGroups.size + 36;
  const height = legendY + 50;
  const legend = [0, 1, 2, 3, 4, 5].map((index) => {
    const x = 38 + index * 64;
    const label = index === 0 ? '0' : `${(index - 1) * 20 + 1}–${index * 20}%`;
    return `<rect x="${x}" y="${legendY + 12}" width="11" height="12" rx="1" fill="${index === 0 ? palette.zero : palette.faces[index - 1]}"/><text x="${x + 15}" y="${legendY + 22}" class="legend-small">${label}</text>`;
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="${height}" viewBox="0 0 440 ${height}" role="img" aria-labelledby="mobile-title mobile-desc" data-theme="${theme}" data-layout="mobile">
 <title id="mobile-title">${esc(title)}</title><desc id="mobile-desc">${esc(visibility)}. ${stats.totalContributions} contributions across ${stats.activeDays} active days from ${data.periodStart} through ${data.periodEnd}. Busiest day ${stats.busiestDayCount} contributions on ${stats.busiestDayDates[0] ?? 'no active date'}. Each date is an isometric daily plot with building height linearly proportional to its exact count. Quarters preserve chronological order. No decorative structure appears among the plots.</desc>
 <defs><linearGradient id="mobile-bg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${palette.bg}"/><stop offset="1" stop-color="${palette.field}"/></linearGradient></defs><rect width="440" height="${height}" fill="url(#mobile-bg)"/>
 <text x="48" y="30" class="mobile-title">${esc(title)}</text><text x="48" y="50" class="mobile-sub">${esc(data.periodStart)} — ${esc(data.periodEnd)} · ${esc(visibility)}</text>
 <text x="48" y="78" class="mobile-stat">${stats.totalContributions.toLocaleString('en-US')}</text><text x="48" y="89" class="mobile-label">CONTRIBUTIONS</text><text x="195" y="78" class="mobile-stat">${stats.activeDays}</text><text x="195" y="89" class="mobile-label">ACTIVE DAYS</text><text x="310" y="78" class="mobile-stat">${stats.busiestDayCount}</text><text x="310" y="89" class="mobile-label">BUSIEST · ${esc(busiestDate)}</text>
 ${sections.join('')}
 <text x="48" y="${legendY}" class="mobile-legend-heading">DAILY HEIGHT / SHARE OF BUSIEST DAY</text>${legend}
 <text x="48" y="${legendY + 42}" class="mobile-foot">${demo ? 'ILLUSTRATIVE FIXTURE ONLY · NOT ACCOUNT ACTIVITY' : `UPDATED ${esc(data.generatedAt.slice(0, 10))} · EXACT COUNTS ARE ALSO PROVIDED AS TEXT`}</text>
 <style>.mobile-title{font:750 14px 'Segoe UI',sans-serif;letter-spacing:1.4px;fill:${palette.edge}}.mobile-sub{font:600 11px 'Segoe UI',sans-serif;fill:${palette.muted}}.mobile-stat{font:750 22px 'Segoe UI',sans-serif;fill:${palette.ink}}.mobile-label{font:700 9px 'Segoe UI',sans-serif;letter-spacing:.5px;fill:${palette.muted}}.quarter{font:750 12px 'Segoe UI',sans-serif;letter-spacing:.8px;fill:${palette.edge};stroke:${palette.bg};stroke-width:2px;paint-order:stroke fill}.quarter tspan{fill:${palette.ink};font-weight:650}.mobile-month{font:800 12px 'Segoe UI',sans-serif;letter-spacing:.5px;fill:${palette.ink};stroke:${palette.bg};stroke-width:2.5px;paint-order:stroke fill}.mobile-legend-heading{font:750 10px 'Segoe UI',sans-serif;letter-spacing:.5px;fill:${palette.muted}}.legend-small{font:650 10px 'Segoe UI',sans-serif;fill:${palette.ink}}.mobile-foot{font:650 8px 'Segoe UI',sans-serif;letter-spacing:.4px;fill:${palette.muted}}</style>
</svg>`;
}

export function renderLandscape(data, { demo = false, theme = 'dark', mobile = false } = {}) {
  validateDataset(data, demo ? 'demo' : 'public');
  const palette = PALETTES[theme];
  if (!palette) throw new Error('Theme must be dark or light.');
  if (mobile) return renderMobileLandscape(data, demo, theme, palette);
  const width = 1200, height = 440;
  const origin = { x: 172, y: 286 };
  const positioned = dateLayout(data.days, origin);
  const maxWeek = Math.max(...positioned.map(entry => entry.week));
  const periodEnd = data.periodEnd;
  const stats = summarizeDays(data.days);
  const peakDate = stats.busiestDayDates.length ? stats.busiestDayDates.join(', ') : 'no active day';
  const cells = positioned.map(entry => isoPlot(entry.x, entry.y, entry.day.count, stats.busiestDayCount, palette, entry.day)).join('');
  const weekLines = Array.from({ length: maxWeek + 2 }, (_, week) => {
    const [x1, y1] = project(week, 0, null, origin), [x2, y2] = project(week, 6, null, origin);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
  }).join('');
  const weekdayLines = Array.from({ length: 7 }, (_, day) => {
    const [x1, y1] = project(0, day, null, origin), [x2, y2] = project(maxWeek + 1, day, null, origin);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
  }).join('');
  const baseA = project(0, 0, null, origin), baseB = project(maxWeek + 1, 0, null, origin), baseC = project(maxWeek + 1, 7, null, origin), baseD = project(0, 7, null, origin);
  const base = `<polygon points="${pts([baseA, baseB, baseC, baseD])}" fill="${palette.slab}" stroke="${palette.grid}" stroke-width="1"/><polygon points="${pts([baseD, baseC, [baseC[0], baseC[1] + 12], [baseD[0], baseD[1] + 12]])}" fill="${palette.field}"/><path d="M${baseA[0]} ${baseA[1]}L${baseB[0]} ${baseB[1]}" stroke="${palette.edge}" stroke-opacity=".62" stroke-width="1.2"/>`;
  const bins = [0, 1, 2, 3, 4, 5].map(index => {
    const x = 602 + index * 96, label = index === 0 ? '0' : `${(index - 1) * 20 + 1}–${index * 20}%`;
    return `<g><rect x="${x}" y="373" width="14" height="12" rx="1.5" fill="${index === 0 ? palette.zero : palette.faces[index - 1]}" stroke="${palette.grid}" stroke-width=".5"/><text x="${x + 19}" y="383" class="legend-item">${label}</text></g>`;
  }).join('');
  const title = demo ? 'ILLUSTRATIVE DATA · NOT ACCOUNT ACTIVITY' : 'GITHUB PROFILE-VISIBLE CONTRIBUTIONS';
  const visibility = demo ? 'SYNTHETIC CALENDAR-SHAPED FIXTURE' : 'BASED ON GITHUB PROFILE CONTRIBUTION ACTIVITY';
  const freshness = demo ? `DEMONSTRATION ONLY · FIXTURE ${esc(data.generatedAt.slice(0, 10))}` : `UPDATED ${esc(data.generatedAt.slice(0, 10))}`;
  const descriptions = `${visibility}. ${stats.totalContributions} contributions across ${stats.activeDays} active days from ${data.periodStart} through ${periodEnd}. Busiest day ${stats.busiestDayCount} on ${peakDate}. Each labeled date is one chronological contribution plot; its accessible label gives the exact daily contribution count and the building height is linearly proportional to that count relative to the busiest day. Cyan scale shows share of peak. Decorative VIRUNA pavilion is outside the plot and is not activity data.`;
  const legend = bins;
  const pavilion = makeSignatureTower(palette, 88, 305);
  return `<?xml version="1.0" encoding="UTF-8"?>
 <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="chart-title chart-desc" data-theme="${theme}" data-layout="desktop">
 <title id="chart-title">${esc(title)}</title><desc id="chart-desc">${esc(descriptions)}</desc>
 <defs><linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${palette.bg}"/><stop offset="1" stop-color="${palette.field}"/></linearGradient><radialGradient id="mist"><stop stop-color="${palette.edge}" stop-opacity=".12"/><stop offset="1" stop-color="${palette.bg}" stop-opacity="0"/></radialGradient><filter id="shadow" x="-20%" y="-20%" width="150%" height="160%"><feGaussianBlur stdDeviation="11"/></filter></defs>
 <rect width="${width}" height="${height}" fill="url(#field)"/><ellipse cx="765" cy="390" rx="670" ry="210" fill="url(#mist)"/>
 <g fill="none" stroke="${palette.grid}" stroke-width=".8" opacity=".1"><path d="M0 86H${width}M0 99H${width}M82 0V${height}M1118 0V${height}"/><path d="M0 86l1200-190M0 99l1200-190" stroke-dasharray="2 8"/></g>
 <text x="34" y="34" class="eyebrow">${esc(title)}</text><text x="34" y="57" class="subtitle">${esc(visibility)} <tspan class="separator">/</tspan> ${esc(data.periodStart)} — ${esc(periodEnd)}</text>
 <ellipse cx="710" cy="303" rx="505" ry="21" fill="${palette.shadow}" opacity=".25" filter="url(#shadow)"/>
 ${base}<g fill="none" stroke="${palette.grid}" stroke-width=".55" opacity=".43">${weekLines}${weekdayLines}</g>
 <g>${cells}</g>${pavilion}<g class="months">${monthLabels(data.days, origin, palette)}</g>
  <text x="34" y="383" class="legend-title">HEIGHT = DAILY CONTRIBUTIONS</text><text x="336" y="383" class="legend-title">COLOR = SHARE OF BUSIEST DAY</text>${legend}
  <path d="M34 404H1166" stroke="${palette.grid}" stroke-width=".8"/><text x="34" y="425" class="footnote">${esc(freshness)} · SIGNATURE PAVILION IS DECORATIVE, OUTSIDE THE DATA PLOTS</text>
  <style>.eyebrow{font:750 13px 'Segoe UI',sans-serif;letter-spacing:2px;fill:${palette.edge}}.subtitle{font:600 15px 'Segoe UI',sans-serif;letter-spacing:.2px;fill:${palette.ink}}.separator{fill:${palette.edge}}.stat-value{font:750 26px 'Segoe UI',sans-serif;fill:${palette.ink}}.stat-label{font:700 10px 'Segoe UI',sans-serif;letter-spacing:1.1px;fill:${palette.muted}}.months{font:800 15px 'Segoe UI',sans-serif;letter-spacing:.3px;fill:${palette.ink};stroke:${palette.bg};stroke-width:3px;paint-order:stroke fill}.year{font:700 11px 'Segoe UI',sans-serif;fill:${palette.ink}}.legend-title{font:800 12px 'Segoe UI',sans-serif;letter-spacing:.25px;fill:${palette.ink}}.legend-item{font:700 13px 'Segoe UI',sans-serif;fill:${palette.ink}}.footnote{font:650 9px 'Segoe UI',sans-serif;letter-spacing:.8px;fill:${palette.muted}}</style>
</svg>`;
}
