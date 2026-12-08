import { copyFile, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const template = await readFile(resolve(root, 'src/templates/profile-readme.md'), 'utf8');
const workDir = resolve(process.env.PROFILE_CALENDAR_WORKDIR || join(tmpdir(), 'viruna-profile-calendar'));
const metaPath = resolve(workDir, 'profile-calendar.meta.json');
const dailyPath = resolve(workDir, 'profile-calendar.daily.json');
const publicationMode = process.env.PROFILE_PUBLICATION_MODE === 'true';
let activitySection = `**Contribution statistics are unavailable for this review.** The public profile calendar did not load, and the authenticated GraphQL request could not connect. No values from the GitSkins reference image are used.\n`;
try {
  const meta = JSON.parse(await readFile(metaPath, 'utf8'));
  if (meta.schemaVersion !== 2 || meta.measure !== 'GitHub profile-visible contribution calendar' || !['profile-public-only', 'profile-public-plus-anonymized-restricted'].includes(meta.visibility)) throw new Error('Activity metadata provenance is invalid.');
  if (meta.visibility === 'profile-public-plus-anonymized-restricted' && meta.ownerApprovedAnonymizedRestrictedCounts !== true) throw new Error('Separate owner approval for anonymized restricted counts is missing.');
  for (const key of ['totalContributions', 'activeDays', 'busiestDayCount']) if (!Number.isSafeInteger(meta[key]) || meta[key] < 0) throw new Error(`Invalid contribution metric: ${key}`);
  const calendar = JSON.parse(await readFile(dailyPath, 'utf8'));
  if (calendar.schemaVersion !== 2 || calendar.periodStart !== meta.periodStart || calendar.periodEnd !== meta.periodEnd || calendar.visibility !== meta.visibility || !Array.isArray(calendar.days)) throw new Error('Daily calendar and summary metadata disagree.');
  const daysTotal = calendar.days.reduce((sum, day) => sum + day.count, 0);
  const activeDays = calendar.days.filter(day => day.count > 0).length;
  const busiest = Math.max(0, ...calendar.days.map(day => day.count));
  if (daysTotal !== meta.totalContributions || activeDays !== meta.activeDays || busiest !== meta.busiestDayCount) throw new Error('Contribution summary does not reconcile with daily calendar.');
  const restrictedNote = ' Based on GitHub profile contribution activity.';
  const busiestDate = Array.isArray(meta.busiestDayDates) && meta.busiestDayDates.length ? ` · ${meta.busiestDayDates.join(', ')}` : '';
  activitySection = `**${meta.totalContributions.toLocaleString('en-US')} contributions** · **${meta.activeDays} active days** · **busiest day ${meta.busiestDayCount}${busiestDate}**\n\n${meta.periodStart} — ${meta.periodEnd} · updated ${meta.generatedAt.slice(0, 10)}.${restrictedNote}\n\n<picture>\n  <source media="(max-width: 480px) and (prefers-color-scheme: dark)" srcset="assets/analytics/contribution-landscape.mobile.dark.svg">\n  <source media="(max-width: 480px) and (prefers-color-scheme: light)" srcset="assets/analytics/contribution-landscape.mobile.light.svg">\n  <source media="(prefers-color-scheme: dark)" srcset="assets/analytics/contribution-landscape.dark.svg">\n  <source media="(prefers-color-scheme: light)" srcset="assets/analytics/contribution-landscape.light.svg">\n  <img alt="${meta.totalContributions} profile-visible contributions across ${meta.activeDays} active days, ${meta.periodStart} through ${meta.periodEnd}. Each isometric daily plot encodes the exact contribution count; cyan intensity indicates its share of the busiest day. The labeled VIRUNA pavilion is decorative and outside the chart." src="assets/analytics/contribution-landscape.dark.svg" width="1200">\n</picture>\n\n`;
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
} finally {
  await Promise.all([rm(metaPath, { force: true }), rm(dailyPath, { force: true })]);
}

const publicationCandidate = template.replace('<!-- ACTIVITY_MODULE -->', activitySection.trimEnd());
if (publicationCandidate.includes('<!-- ACTIVITY_MODULE -->')) throw new Error('README activity marker was not replaced.');
const reviewNotice = `**LOCAL OWNER-REVIEW DRAFT — NOT APPROVED FOR PUBLICATION**

The identity copy, project descriptions, capabilities and interests are proposals pending your review. Project illustrations are concept art, not evidence or screenshots.`;
const readme = `${reviewNotice}\n\n${publicationCandidate}`;
let candidate = publicationCandidate;

if (activitySection.startsWith('**Statistics are withheld') || activitySection.startsWith('**Contribution statistics are unavailable')) {
  candidate = candidate.replace(/\n### 02 \/ CONTRIBUTION CITY\n\n[\s\S]*?\n---\n(?=\n### 03 \/ SELECTED ENGINEERING WORK)/, '');
  candidate = candidate
    .replace('### 03 / SELECTED ENGINEERING WORK', '### 02 / SELECTED ENGINEERING WORK')
    .replace('### 04 / ENGINEERING CAPABILITIES', '### 03 / ENGINEERING CAPABILITIES')
    .replace('### 05 / AREAS OF EXPLORATION', '### 04 / AREAS OF EXPLORATION')
    .replace('### 06 / CONNECT', '### 05 / CONNECT');
}
if (candidate.includes('<!-- ACTIVITY_MODULE -->')) throw new Error('Publication README activity marker was not replaced.');
candidate = `${candidate.replace(/\n{3,}/g, '\n\n').trim()}\n`;
await writeFile(resolve(root, 'README.md'), publicationMode ? candidate : readme, 'utf8');

if (!publicationMode) {
  // Keep a separate clean candidate for owner review; never copy fixtures or internal research.
  const publishAssets = resolve(root, 'publish/assets');
  await rm(publishAssets, { recursive: true, force: true });
  await mkdir(resolve(publishAssets, 'hero'), { recursive: true });
  await mkdir(resolve(publishAssets, 'projects'), { recursive: true });
  await mkdir(resolve(publishAssets, 'projects/modules'), { recursive: true });
  await mkdir(resolve(publishAssets, 'icons'), { recursive: true });
  await mkdir(resolve(publishAssets, 'brand'), { recursive: true });
  for (const theme of ['dark', 'light']) await copyFile(resolve(root, `assets/hero/system-viruna-${theme}.jpg`), resolve(publishAssets, `hero/system-viruna-${theme}.jpg`));
  // Preserve the V1 project art in the candidate even though the compact V2 README uses modules.
  for (const file of ['portfolio-concept.svg', 'landslide-concept.svg', 'design-studio-concept.svg']) await copyFile(resolve(root, `assets/projects/${file}`), resolve(publishAssets, `projects/${file}`));
  for (const name of ['portfolio', 'landslide', 'studio']) for (const theme of ['dark', 'light']) {
    const file = `${name}.${theme}.svg`;
    await copyFile(resolve(root, `assets/projects/modules/${file}`), resolve(publishAssets, `projects/modules/${file}`));
  }
  for (const name of ['software-systems', 'creative-web', 'robotics-embedded', 'ai-workflows']) for (const theme of ['dark', 'light']) {
    const file = `${name}.${theme}.svg`;
    await copyFile(resolve(root, `assets/icons/${file}`), resolve(publishAssets, `icons/${file}`));
  }
  for (const theme of ['dark', 'light']) await copyFile(resolve(root, `assets/brand/viruna-footer.${theme}.svg`), resolve(publishAssets, `brand/viruna-footer.${theme}.svg`));
  await mkdir(resolve(root, 'publish/.github/workflows'), { recursive: true });
  await mkdir(resolve(root, 'publish/scripts'), { recursive: true });
  await mkdir(resolve(root, 'publish/src/renderers'), { recursive: true });
  await mkdir(resolve(root, 'publish/src/templates'), { recursive: true });
  await copyFile(resolve(root, '.github/workflows/update-profile.yml'), resolve(root, 'publish/.github/workflows/update-profile.yml'));
  await copyFile(resolve(root, 'scripts/fetch-public-activity.mjs'), resolve(root, 'publish/scripts/fetch-public-activity.mjs'));
  await copyFile(resolve(root, 'scripts/generate-readme.mjs'), resolve(root, 'publish/scripts/generate-readme.mjs'));
  await copyFile(resolve(root, 'scripts/render-profile-art.mjs'), resolve(root, 'publish/scripts/render-profile-art.mjs'));
  await copyFile(resolve(root, 'src/renderers/landscape.mjs'), resolve(root, 'publish/src/renderers/landscape.mjs'));
  await copyFile(resolve(root, 'src/renderers/profile-art.mjs'), resolve(root, 'publish/src/renderers/profile-art.mjs'));
  await copyFile(resolve(root, 'src/templates/profile-readme.md'), resolve(root, 'publish/src/templates/profile-readme.md'));

  // Copy only a verified production calendar. Demo fixtures never enter the candidate.
  const analyticsFiles = [
    'contribution-landscape.dark.svg', 'contribution-landscape.light.svg',
    'contribution-landscape.mobile.dark.svg', 'contribution-landscape.mobile.light.svg',
  ];
  let hasProductionCalendar = true;
  try { for (const file of analyticsFiles) await stat(resolve(root, 'assets/analytics', file)); }
  catch (error) { if (error.code === 'ENOENT') hasProductionCalendar = false; else throw error; }
  if (hasProductionCalendar && !activitySection.startsWith('**Contribution statistics are unavailable')) {
    await mkdir(resolve(publishAssets, 'analytics'), { recursive: true });
    for (const file of analyticsFiles) await copyFile(resolve(root, 'assets/analytics', file), resolve(publishAssets, 'analytics', file));
  }
  await writeFile(resolve(root, 'publish/README.md'), candidate, 'utf8');
}
console.log(publicationMode
  ? 'Generated the native publication README from verified input. No network or GitHub write occurred.'
  : 'Generated the complete local owner-review README and rebuilt the full clean publication candidate. No network or GitHub write occurred.');
