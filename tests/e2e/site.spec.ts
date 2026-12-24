import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const pages = [
  { path: '/', title: 'Nina Zhao | Software engineer', heading: 'Nina Zhao' },
  { path: '/about/', title: 'About | Nina Zhao', heading: 'About' },
  { path: '/work/', title: 'Work | Nina Zhao', heading: 'Work' },
  { path: '/blog/', title: 'Blog | Nina Zhao', heading: 'Blog' },
];

const isPhone = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;

/** Waits until the page responds to clicks, not just until its HTML is visible. */
async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState('networkidle');
}

async function chooseFromMenu(page: Page, name: string) {
  if (isPhone(page)) await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation').getByRole('link', { name }).click();
}

for (const { path, title, heading } of pages) {
  test(`${path} opens directly and is accessible`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await open(page, path);
    await expect(page).toHaveTitle(title);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`${path} never scrolls sideways or cuts off card text`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      const layout = await page.evaluate(() => {
        const root = document.documentElement;
        const backs = [...document.querySelectorAll('[data-turned] div:has(> ul)')];
        return {
          sideways: root.scrollWidth - root.clientWidth,
          cutOff: backs.filter((back) => back.scrollHeight > back.clientHeight + 1)
            .length,
        };
      });
      expect(layout, `at ${width}px wide`).toEqual({ sideways: 0, cutOff: 0 });
    }
  });
}

test('the menu moves between pages', async ({ page }) => {
  await open(page, '/');
  await chooseFromMenu(page, 'Work');
  await expect(page).toHaveURL(/\/work\/?$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Work');
  await chooseFromMenu(page, 'Blog');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blog');
  await chooseFromMenu(page, 'About');
  await expect(page).toHaveURL(/\/about\/?$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About');
});

test('the phone menu closes with Escape', async ({ page }) => {
  test.skip(!isPhone(page), 'The full menu is always visible on wide screens.');
  await open(page, '/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('scroll down leads to the description, and the chevron to Work', async ({
  page,
}) => {
  await open(page, '/');
  await page.getByRole('link', { name: 'Scroll down' }).click();
  await expect(page.getByText('Experienced in building')).toBeInViewport();
  await page.getByRole('link', { name: 'More about my work' }).click();
  await expect(page).toHaveURL(/\/work\/?$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('the About text links to Work and the blog', async ({ page }) => {
  await open(page, '/about/');
  const text = page.getByRole('main');
  await text.getByRole('link', { name: 'here' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Work');
  await page.goBack();
  await text.getByRole('link', { name: 'my blog page' }).click();
  await expect(page.getByText('Coming soon...stay tuned')).toBeVisible();
});

test('a card turns over', async ({ page }) => {
  await open(page, '/work/');
  const button = page.getByRole('button', { name: /^Turn over/ }).first();
  const turner = page.locator('[data-turned] > div').first();
  await expect(turner).toHaveCSS('transform', 'none');

  if (isPhone(page)) await button.tap();
  else await button.hover();
  await expect(turner).toHaveCSS('transform', /^matrix3d\(-1,/);

  if (isPhone(page)) await button.tap();
  else await page.mouse.move(0, 0);
  await expect(turner).toHaveCSS('transform', /^(none|matrix\(1, 0, 0, 1|matrix3d\(1,)/);
});

test('a card turns over with the keyboard', async ({ page, browserName }) => {
  test.skip(
    isPhone(page) || browserName === 'webkit',
    'Phones have no Tab key, and Safari skips buttons with Tab unless a setting is on.',
  );
  await open(page, '/work/');
  const turner = page.locator('[data-turned] > div').first();
  const button = page.getByRole('button', { name: /^Turn over/ }).first();
  for (let i = 0; i < 10; i += 1) {
    await page.keyboard.press('Tab');
    if (await button.evaluate((element) => element === document.activeElement)) break;
  }
  await expect(button).toBeFocused();
  await expect(turner).toHaveCSS('transform', /^matrix3d\(-1,/);
});

test('motion switches off for people who ask for less', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/work/');
  await expect(page.locator('[data-turned] > div').first()).toHaveCSS(
    'transition-duration',
    '0s',
  );
  await page.goto('/');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});

test('an unknown address shows the not found page', async ({ page }) => {
  const response = await page.goto('/nothing-here');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
