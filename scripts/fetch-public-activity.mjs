import { copyFile, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { renderLandscape, summarizeDays, validateDataset } from '../src/renderers/landscape.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const optIn = process.env.ALLOW_PROFILE_VISIBLE_CONTRIBUTION_COUNTS === 'true';
const allowRestricted = process.env.ALLOW_ANONYMIZED_RESTRICTED_COUNTS === 'true';
const snapshotPath = process.env.PROFILE_CALENDAR_SNAPSHOT_PATH;
if (!optIn) throw new Error('No request was made. Set ALLOW_PROFILE_VISIBLE_CONTRIBUTION_COUNTS=true only after approving use of the profile-visible aggregate calendar.');
const token = process.env.PROFILE_CONTRIBUTION_TOKEN;
if (!snapshotPath && !token) throw new Error('PROFILE_CONTRIBUTION_TOKEN is required; no request was made. Do not pass or log credentials on the command line.');

const now = new Date();
const year = now.getUTCFullYear();
const today = new Date(Date.UTC(year, now.getUTCMonth(), now.getUTCDate()));
const dayMs = 86_400_000;
const periodEnd = today.toISOString().slice(0, 10);
const periodStart = new Date(today.valueOf() - 366 * dayMs).toISOString().slice(0, 10);
const from = `${periodStart}T00:00:00Z`;
const to = `${today.toISOString().slice(0, 10)}T23:59:59Z`;
const query = `query ProfileCalendar($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      restrictedContributionsCount
      hasAnyRestrictedContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

async function queryCalendar() {
  let lastError = 'unknown API response';
  for (let attempt = 0; attempt < 3; attempt++) {
    let response;
    try {
      response = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'viruna-profile-generator/2.0', 'X-GitHub-Api-Version': '2026-03-10' },
        body: JSON.stringify({ query, variables: { login: 'v-perera', from, to } }),
      });
    } catch {
      lastError = 'network failure';
      if (attempt < 2) await new Promise(resolveDelay => setTimeout(resolveDelay, [1000, 3000][attempt]));
      continue;
    }
    const retryAfter = Number(response.headers.get('retry-after') || 0);
    const rateLimited = response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0';
    if ((response.status === 429 || response.status >= 500 || rateLimited) && attempt < 2) {
      await new Promise(resolveDelay => setTimeout(resolveDelay, retryAfter ? Math.min(retryAfter * 1000, 30_000) : [1000, 3000][attempt]));
      continue;
    }
    if (!response.ok) {
      if ((response.status === 429 || response.status >= 500 || rateLimited) && attempt < 2) {
        const reset = Number(response.headers.get('x-ratelimit-reset') || 0);
        const resetDelay = reset > 0 ? Math.max(0, reset * 1000 - Date.now()) : 0;
        const delayMs = retryAfter > 0 ? Math.min(retryAfter * 1000, 30_000) : resetDelay ? Math.min(resetDelay, 30_000) : [1000, 3000][attempt];
        await new Promise(resolveDelay => setTimeout(resolveDelay, delayMs));
        continue;
      }
      throw new Error(`GitHub GraphQL request failed (${response.status}); last-known-good assets were left untouched.`);
    }
    let payload;
    try { payload = await response.json(); } catch { throw new Error('GitHub GraphQL returned invalid JSON; last-known-good assets were left untouched.'); }
    if (payload.errors?.length) {
      const exhausted = response.headers.get('x-ratelimit-remaining') === '0';
      if (exhausted && attempt < 2) {
        const reset = Number(response.headers.get('x-ratelimit-reset') || 0);
        const resetDelay = reset > 0 ? Math.max(0, reset * 1000 - Date.now()) : 0;
        const delayMs = retryAfter > 0 ? Math.min(retryAfter * 1000, 30_000) : resetDelay ? Math.min(resetDelay, 30_000) : [1000, 3000][attempt];
        await new Promise(resolveDelay => setTimeout(resolveDelay, delayMs));
        continue;
      }
      throw new Error('GitHub GraphQL returned an error or rate limit; no output was changed.');
    }
    if (!payload.data?.user?.contributionsCollection) throw new Error('GitHub GraphQL did not return a complete contribution calendar; no output was changed.');
    return payload.data.user.contributionsCollection;
  }
  throw new Error(`GitHub GraphQL retry limit reached (${lastError}); last-known-good assets were left untouched.`);
}

let collection;
if (snapshotPath) {
  let response;
  try { response = JSON.parse(await readFile(resolve(snapshotPath), 'utf8')); }
  catch { throw new Error('The local calendar snapshot could not be read as JSON; no output was changed.'); }
  collection = response?.data?.user?.contributionsCollection;
  if (!collection || (response?.data?.user?.login && response.data.user.login !== 'v-perera')) throw new Error('The snapshot does not contain the expected v-perera GraphQL contribution collection; no output was changed.');
} else {
  collection = await queryCalendar();
}
const calendar = collection.contributionCalendar;
if (!Array.isArray(calendar?.weeks) || !Number.isSafeInteger(calendar.totalContributions) || calendar.totalContributions < 0) throw new Error('GraphQL calendar has an invalid shape; no output was changed.');
const restricted = Number(collection.restrictedContributionsCount ?? 0);
if (!Number.isSafeInteger(restricted) || restricted < 0 || restricted > calendar.totalContributions || (typeof collection.hasAnyRestrictedContributions === 'boolean' && (collection.hasAnyRestrictedContributions !== (restricted > 0)))) throw new Error('GraphQL returned inconsistent restricted-contribution metadata; no output was changed.');
if (restricted > 0 && !allowRestricted) throw new Error('The profile calendar includes anonymized restricted contributions. No output was changed. Approve ALLOW_ANONYMIZED_RESTRICTED_COUNTS separately, or use a token without read:user to request public-only data.');
const sourceDays = calendar.weeks.flatMap(week => week.contributionDays);
const days = snapshotPath
  ? sourceDays.map(day => ({ date: day.date, count: day.contributionCount }))
  : sourceDays.filter(day => day.date >= periodStart && day.date <= periodEnd).map(day => ({ date: day.date, count: day.contributionCount }));
if (!days.length || (!snapshotPath && (days[0].date !== periodStart || days.at(-1).date !== periodEnd))) throw new Error('Calendar dates do not match the expected trailing-year range; no output was changed.');
const actualStart = days[0].date;
const actualEnd = days.at(-1).date;
const dataset = {
  schemaVersion: 2,
  mode: 'public',
  measure: 'GitHub profile-visible contribution calendar',
  periodStart: actualStart,
  periodEnd: actualEnd,
  generatedAt: now.toISOString(),
  calendarTotal: calendar.totalContributions,
  provenance: {
    kind: 'github-graphql-public-profile-calendar',
    login: 'v-perera',
    calendarYear: Number(actualEnd.slice(0, 4)),
    ownerApprovedProfileVisibleCounts: true,
    ownerApprovedAnonymizedRestrictedCounts: allowRestricted,
    visibility: restricted > 0 ? 'profile-public-plus-anonymized-restricted' : 'profile-public-only',
  },
  days,
};
validateDataset(dataset, 'public');
const summary = summarizeDays(days);
if (summary.totalContributions !== calendar.totalContributions) throw new Error('Daily values do not reconcile with GitHub total; no output was changed.');

// Keep normalized response data in the runner's temporary directory, never in the public repository.
const workDir = resolve(process.env.PROFILE_CALENDAR_WORKDIR || join(tmpdir(), 'viruna-profile-calendar'));
await mkdir(workDir, { recursive: true });
const metadataTemp = resolve(workDir, 'profile-calendar.meta.json');
const dailyTemp = resolve(workDir, 'profile-calendar.daily.json');
try {
    await writeFile(metadataTemp, JSON.stringify({ schemaVersion: 2, measure: dataset.measure, periodStart: dataset.periodStart, periodEnd: dataset.periodEnd, generatedAt: dataset.generatedAt, visibility: dataset.provenance.visibility, ownerApprovedAnonymizedRestrictedCounts: dataset.provenance.ownerApprovedAnonymizedRestrictedCounts, ...summary, busiestDayDates: summary.busiestDayDates }, null, 2), 'utf8');
  await writeFile(dailyTemp, JSON.stringify({ schemaVersion: 2, periodStart: dataset.periodStart, periodEnd: dataset.periodEnd, visibility: dataset.provenance.visibility, days }, null, 2), 'utf8');
} catch (error) {
  await Promise.all([rm(metadataTemp, { force: true }), rm(dailyTemp, { force: true })]);
  throw new Error(`Could not stage normalized calendar in the runner's temporary directory; existing public assets were not changed. ${error.message}`);
}

// Render and validate every replacement before swapping any production asset.
const analytics = resolve(root, 'assets/analytics');
await mkdir(analytics, { recursive: true });
const staged = [];
try {
  for (const theme of ['dark', 'light']) for (const mobile of [false, true]) {
    const suffix = mobile ? `.mobile.${theme}` : `.${theme}`;
    const target = resolve(analytics, `contribution-landscape${suffix}.svg`);
    const temp = `${target}.next`;
    await writeFile(temp, renderLandscape(dataset, { theme, mobile }), 'utf8');
    staged.push([temp, target]);
  }
  const backups = [];
  const replaced = [];
  let rollbackComplete = true;
  try {
    for (const [, target] of staged) {
      const backup = `${target}.previous`;
      try { await copyFile(target, backup); backups.push([backup, target]); }
      catch (error) { if (error.code === 'ENOENT') backups.push([null, target]); else throw error; }
    }
    for (const [temp, target] of staged) { await rename(temp, target); replaced.push(target); }
  } catch (error) {
    for (const target of replaced.reverse()) {
      const backup = backups.find(([, original]) => original === target)?.[0];
      try {
        if (backup) { await rm(target, { force: true }); await rename(backup, target); }
        else await rm(target, { force: true });
      } catch { rollbackComplete = false; }
    }
    if (!rollbackComplete) console.error('Rollback was incomplete; .previous recovery copies were preserved.');
    throw error;
  } finally {
    if (rollbackComplete) await Promise.all(backups.filter(([backup]) => backup).map(([backup]) => rm(backup, { force: true })));
  }
} catch (error) {
  await Promise.all(staged.map(([temp]) => rm(temp, { force: true })));
  await Promise.all([rm(metadataTemp, { force: true }), rm(dailyTemp, { force: true })]);
  throw new Error(`Profile calendar update failed; existing files were restored or rollback copies were preserved. ${error.message}`);
}

console.log(`Rendered the approved profile calendar for ${dataset.periodStart} through ${dataset.periodEnd}. Normalized counts remain in the runner's temporary directory; repository details were not queried.`);
