import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { chapters } from '../curriculum/lessons.mjs';

const base = '/learning-atlas/typescript-lab/';
const server = await preview({ base, preview: { host: '127.0.0.1', port: 0 } });
const url = new URL(
  base,
  `http://127.0.0.1:${server.httpServer.address().port}`,
).href;
const browser = await chromium
  .launch({
    executablePath: process.env.CHROME_PATH,
  })
  .catch(async (error) => {
    await server.close();
    throw error;
  });

async function open(context) {
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === new URL(url).origin
      ? route.continue()
      : route.abort(),
  );
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url);
  await page
    .getByText('草稿與進度已自動儲存', { exact: true })
    .waitFor({ state: 'attached' });
  return { page, errors };
}

function editor(page) {
  return page.getByRole('textbox', {
    name: /Editor content|TypeScript 程式碼/i,
  });
}

async function waitForFocus(locator) {
  await locator.evaluate((target) => {
    if (target === document.activeElement) return;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        target.removeEventListener('focus', focused);
        reject(new Error('預期的控制項未取得焦點'));
      }, 3000);
      function focused() {
        clearTimeout(timer);
        resolve();
      }
      target.addEventListener('focus', focused, { once: true });
    });
  });
}

const runShortcut =
  process.platform === 'darwin' ? 'Meta+Enter' : 'Control+Enter';

try {
  const desktop = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });
  const { page, errors } = await open(desktop);
  await page.keyboard.press('Tab');
  await waitForFocus(page.getByRole('link', { name: '跳至練習內容' }));
  await page.keyboard.press('Tab');
  await waitForFocus(page.getByRole('link', { name: 'TypeScript Lab 首頁' }));
  await page.keyboard.press('Shift+Tab');
  await waitForFocus(page.getByRole('link', { name: '跳至練習內容' }));

  const chapterNav = page.getByRole('navigation', { name: '課程章節' });
  const result = page.getByRole('region', { name: '程式編輯與結果' });
  const runButton = result.getByRole('button', { name: '執行與檢查' });
  assert.equal(chapters.length, 10);
  assert.equal(chapters.flatMap((chapter) => chapter.lessons).length, 40);
  const exerciseNav = page.getByRole('navigation', { name: '章節練習' });
  for (const chapter of chapters) {
    await chapterNav
      .getByRole('button', { name: chapter.title, exact: false })
      .click();
    for (const lesson of chapter.lessons) {
      const step = exerciseNav.getByRole('button', { name: lesson.title });
      await step.click();
      assert.equal(await step.getAttribute('aria-current'), 'step');
      await page
        .getByRole('heading', { name: lesson.title, exact: true })
        .waitFor();
      const input = editor(page);
      await input.waitFor();
      assert.equal(await page.locator('.editor-fallback').count(), 0);

      await input.focus();
      await page.keyboard.press('Control+Home');
      await page.keyboard.insertText('const browserProbe: number = "wrong";\n');
      await page.keyboard.press(runShortcut);
      await result.getByText('請先修正型別錯誤', { exact: true }).waitFor();

      await page.getByRole('button', { name: '查看解答' }).click();
      await page.getByRole('button', { name: '放入編輯器' }).click();
      await runButton.click();
      await result.getByText('全部通過，練習完成', { exact: true }).waitFor();
      await page.getByText('練習已完成', { exact: true }).waitFor();

      await page.reload();
      await page
        .getByRole('heading', { name: lesson.title, exact: true })
        .waitFor();
      await page.getByText('練習已完成', { exact: true }).waitFor();
      await editor(page).focus();
      await page.keyboard.press(runShortcut);
      await result.getByText('全部通過，練習完成', { exact: true }).waitFor();
      console.log(`PASS ${lesson.id} ${lesson.title}`);
    }
  }
  assert.deepEqual(errors, []);
  await desktop.close();

  const mobile = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  const { page: mobilePage, errors: mobileErrors } = await open(mobile);
  const trigger = mobilePage.getByRole('button', { name: '切換章節選單' });
  const dialog = mobilePage.getByRole('dialog', { name: '學習路徑' });
  await dialog.waitFor({ state: 'hidden' });
  await trigger.focus();
  await mobilePage.keyboard.press('Enter');
  await dialog.waitFor();
  assert.equal(
    await dialog.evaluate((el) => el.contains(document.activeElement)),
    true,
  );
  await mobilePage.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await waitForFocus(trigger);
  await mobilePage.keyboard.press('Enter');
  await dialog
    .getByRole('button', { name: chapters[1].title, exact: false })
    .press('Enter');
  await dialog.waitFor({ state: 'hidden' });
  await mobilePage
    .getByRole('heading', { name: chapters[1].title, exact: true })
    .waitFor();
  await waitForFocus(trigger);
  assert.deepEqual(mobileErrors, []);
  console.log('PASS keyboard navigation and mobile chapter menu (375 px)');
} finally {
  await browser.close();
  await server.close();
}
