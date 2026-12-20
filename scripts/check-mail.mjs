// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

const comparison =
  'Compare Vendor only with Original. Which checks still count?';

async function checkWorksheet(page, wide) {
  const sheet = page.locator('#exercise-7');
  assert.equal(await sheet.locator('a[download]').getAttribute('href'),
    '/interface/samples/sender-checklist.txt');
  assert.deepEqual(await sheet.locator('dt').allInnerTexts(),
    ['Observed', 'Verified', 'Unknown', 'Decision']);
  for (const row of await sheet.locator('dl > div').all()) {
    const cells = row.locator('dd');
    assert.equal(await cells.count(), 2);
    const finding = await cells.first().boundingBox();
    const prompt = await cells.last().boundingBox();
    assert.ok(wide
      ? prompt.x >= finding.x + finding.width && prompt.y === finding.y
      : prompt.y >= finding.y + finding.height && prompt.x === finding.x,
    'Each prompt must stay with its finding');
  }
}

async function checkWorkedAnswers(page) {
  const paper = await page.context().browser().newPage({
    javaScriptEnabled: false, viewport: { width: 390, height: 780 },
  });
  try {
    await paper.goto(new URL('#exercise-3', page.url()).href);
    const task = paper.locator('#exercise-3');
    assert.ok(await task.locator('.settings').isHidden());
    assert.ok((await task.locator('.alignment-prompt').innerText())
      .startsWith(comparison));
    assert.match(await task.locator('.scenario').innerText(),
      /Original \(reference\)/);
    await task.locator('summary').press('Enter');
    const answers = task.locator('.fallback dl > div');
    assert.equal(await answers.count(), 5);
    assert.match(await answers.nth(1).innerText(),
      /Vendor only\s+Fail relaxed · Fail strict\s+Both checks identify/);
    assert.match(await answers.nth(2).innerText(),
      /Subdomain\s+Pass relaxed · Fail strict\s+The envelope and author share/);
    await checkWorksheet(paper, false);
    await paper.setViewportSize({ width: 1920, height: 1080 });
    await checkWorksheet(paper, true);
  } finally {
    await paper.close();
  }
}

export async function checkMail(page) {
  const signature = page.locator('#exercise-2');
  await signature.locator('button').first().waitFor();
  for (let n = 1; n <= 7; n++) {
    const target = page.locator('#exercise-' + n);
    assert.equal(await target.count(), 1);
    assert.ok((await target.getAttribute('data-example'))
      .startsWith('Exercise ' + n + ' · '));
    assert.match(await target.innerText(), new RegExp('^Exercise\\s+' + n));
  }
  assert.ok(await page.locator('.envelope details[open]')
    .filter({ hasText: 'Reply-To' }).isVisible());
  for (const id of ['sender-identities', 'registration-record']) {
    assert.equal(await page.locator('.examples a[href="#' + id + '"]')
      .count(), 1);
  }
  for (const n of [5, 6]) {
    const exercise = page.locator('.pair > .explain + #exercise-' + n);
    await exercise.getByRole('button').nth(n === 5 ? 2 : 1).press('Enter');
    assert.equal(await exercise.locator('.feedback .finding:visible b')
      .innerText(), 'Correct');
  }
  const task = page.locator('#exercise-3');
  await checkWorkedAnswers(page);
  const prompt = task.locator('.alignment-prompt');
  assert.ok((await prompt.innerText()).startsWith(comparison));
  assert.match(await prompt.innerText(), /Subdomain with relaxed alignment/);
  assert.doesNotMatch(await task.locator('..').locator('.explain').innerText(),
    /Choose Subdomain|lose our only aligned path/);
  assert.ok(await prompt.evaluate(el => {
    const first = el.parentElement.querySelector('button');
    return el.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING
      && el.getBoundingClientRect().bottom <= first.getBoundingClientRect().top;
  }));

  // Only Subdomain changes outcome under strict alignment.
  const strict = task.getByRole('checkbox');
  const buttons = task.locator('.settings').getByRole('button');
  assert.equal(await buttons.count(), 5);
  assert.equal(await buttons.first().innerText(), 'Original (reference)');
  assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true');
  assert.ok(!await strict.isChecked());
  await task.getByRole('button', { name: 'Vendor only' }).click();
  assert.equal(await task.locator('.finding b').innerText(), 'DMARC fails');
  assert.deepEqual(await task.locator('[data-auth]').allInnerTexts(),
    ['Pass', 'Pass']);
  assert.equal(await task.locator('[data-qualifies=true]').count(), 0);
  await task.getByRole('button', { name: 'Subdomain' }).press('Enter');
  assert.equal(await task.locator('.finding b').innerText(), 'DMARC passes');
  assert.equal(await task.locator('[data-qualifies=true]')
    .getAttribute('data-path'), 'spf');
  assert.doesNotMatch(await task.locator('.finding').innerText(),
    /Only relaxed|strict/);
  await strict.press('Space');
  assert.equal(await task.locator('.finding b').innerText(), 'DMARC fails');
  assert.equal(await task.locator('[data-qualifies=true]').count(), 0);
  await strict.uncheck();
  for (const [i, button] of (await buttons.all()).entries()) {
    await button.press('Enter');
    assert.equal(await button.getAttribute('aria-pressed'), 'true');
    for (const mode of [false, true]) {
      await strict.setChecked(mode);
      const pass = [true, false, !mode, true, true][i];
      assert.equal(await task.locator('.finding b').innerText(),
        pass ? 'DMARC passes' : 'DMARC fails');
      assert.equal(await task.locator('[data-qualifies=true]').count(),
        [1, 0, Number(!mode), 1, 2][i]);
    }
  }
  await strict.uncheck();
  await buttons.first().press('Enter');

  const status = signature.locator('[data-signature]');
  assert.equal(await status.innerText(), 'Valid');
  await signature.getByRole('button', { name: 'Change the subject' })
    .press('Enter');
  await status.filter({ hasText: 'Invalid' }).waitFor();
  assert.equal(await signature.locator('[data-hash]').innerText(), 'Matches');
  await signature.getByRole('button', { name: 'Original' }).press('Enter');
  await status.filter({ hasText: 'Valid' }).waitFor();
}
