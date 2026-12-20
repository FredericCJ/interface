// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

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
  const task = page.locator('#exercise-3');
  const prompt = task.locator('.task-hint');
  assert.match(await prompt.innerText(), /^Choose Vendor only/);
  assert.match(await prompt.innerText(), /Next try Subdomain with/);
  assert.ok(await prompt.evaluate(el => {
    const first = el.parentElement.querySelector('button');
    return el.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING
      && el.getBoundingClientRect().bottom <= first.getBoundingClientRect().top;
  }));

  // Only Subdomain changes outcome under strict alignment.
  const strict = task.getByRole('checkbox');
  const buttons = task.locator('.settings').getByRole('button');
  assert.equal(await buttons.count(), 5);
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
