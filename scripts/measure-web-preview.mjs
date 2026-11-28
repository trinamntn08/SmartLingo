import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { createWebPreview } from './serve-web.mjs';

const [baseline, candidate, count = '7'] = process.argv.slice(2);
const samples = Number(count);
if (!baseline || !candidate || !Number.isInteger(samples) || samples < 1) {
  throw new Error('Usage: node scripts/measure-web-preview.mjs BASELINE_DIST CANDIDATE_DIST [SAMPLES]');
}

const buildInfo = async directory => {
  const manifest = JSON.parse(await readFile(path.join(directory, 'offline-manifest.json'), 'utf8'));
  return {
    buildId: manifest.buildId,
    javascriptBytes: manifest.files.filter(file => /\.js$/.test(file.url)).reduce((total, file) => total + file.size, 0),
    offlineBytes: manifest.totalBytes,
    files: manifest.files.length,
  };
};

const profiles = {
  desktop: { viewport: { width: 1440, height: 1000 } },
  narrow: { viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true },
};

async function elapsed(action) {
  const start = performance.now();
  await action();
  return performance.now() - start;
}

async function journey(browser, profile, origin) {
  const context = await browser.newContext(profile);
  try {
    const page = await context.newPage();
    const ready = current => current.getByRole('button', { name: /Start greetings practice/ }).waitFor();
    const coldStart = await elapsed(async () => { await page.goto(origin, { waitUntil: 'commit' }); await ready(page); });
    const warmStart = await elapsed(async () => { await page.reload({ waitUntil: 'commit' }); await ready(page); });
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    const search = await elapsed(async () => {
      await page.getByRole('textbox', { name: 'Search lessons' }).fill('appointment');
      await page.getByRole('button', { name: 'Explore Health and appointments →', exact: true }).waitFor();
      await page.getByRole('button', { name: /Explore Restaurant/ }).waitFor({ state: 'hidden' });
    });
    const openTopic = await elapsed(async () => {
      await page.getByRole('button', { name: 'Explore Health and appointments →', exact: true }).click();
      await page.getByRole('heading', { name: /^Vocabulary · / }).waitFor();
    });
    const openLesson = await elapsed(async () => {
      await page.getByRole('button', { name: /^Open / }).first().click();
      await page.getByRole('button', { name: /Continue to dialogue/ }).waitFor();
    });
    await page.getByRole('button', { name: 'Profile', exact: true }).click();
    await page.getByRole('button', { name: 'Download for offline use' }).click();
    await page.getByText('Ready for offline use', { exact: true }).waitFor();
    await context.setOffline(true);
    await page.close();
    const offlinePage = await context.newPage();
    const offlineStart = await elapsed(async () => { await offlinePage.goto(origin, { waitUntil: 'commit' }); await ready(offlinePage); });
    return { coldStart, warmStart, search, openTopic, openLesson, offlineStart };
  } finally {
    await context.close();
  }
}

function summarize(runs) {
  return Object.fromEntries(Object.keys(runs[0]).map(metric => {
    const values = runs.map(run => run[metric]).sort((a, b) => a - b);
    const median = (values[Math.floor((values.length - 1) / 2)] + values[Math.ceil((values.length - 1) / 2)]) / 2;
    return [metric, { median: Math.round(median), min: Math.round(values[0]), max: Math.round(values.at(-1)) }];
  }));
}

const builds = await Promise.all([baseline, candidate].map(buildInfo));
const servers = [baseline, candidate].map(directory => createWebPreview(directory));
try {
  const origins = await Promise.all(servers.map(async server => {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    return `http://127.0.0.1:${server.address().port}/`;
  }));
  const browser = await chromium.launch({ channel: 'chromium' });
  try {
    const results = {};
    for (const [name, profile] of Object.entries(profiles)) {
      const runs = [[], []];
      for (let sample = 0; sample < samples; sample++) {
        for (const index of sample % 2 ? [1, 0] : [0, 1]) runs[index].push(await journey(browser, profile, origins[index]));
      }
      results[name] = { baseline: summarize(runs[0]), candidate: summarize(runs[1]) };
    }
    console.log(JSON.stringify({ browser: browser.version(), samples, builds, timingsMs: results }, null, 2));
  } finally {
    await browser.close();
  }
} finally {
  await Promise.all(servers.map(server => new Promise(resolve => server.close(resolve))));
}
