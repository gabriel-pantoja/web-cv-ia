import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { phonePattern } from '../src/lib/phonePattern';

test('shows the name on a dark background', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Gabriel Pantoja' })).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(5, 7, 13)');
});

test('serves the name in the HTML, without JavaScript', async ({ request }) => {
  const html = await (await request.get('/')).text();

  expect(html).toContain('Gabriel Pantoja</h1>');
});

test('does not publish a phone number', async ({ request }) => {
  const html = await (await request.get('/')).text();

  expect(html).not.toMatch(phonePattern);
  expect(html).not.toMatch(/href="(tel:|https:\/\/wa\.me)/);
});

// 640 px equivale a uma tela de 1280 px com zoom de 200%.
for (const width of [360, 640, 768, 1280]) {
  test.describe(`at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 } });

    test('has no sideways scroll', async ({ page }) => {
      await page.goto('/');

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });

    test('has touch targets of at least 44px', async ({ page }) => {
      await page.goto('/');

      for (const target of await page
        .locator('a:not([href="#content"].sr-only), summary, button')
        .all()) {
        const box = await target.boundingBox();
        expect(box?.height, await target.innerText()).toBeGreaterThanOrEqual(44);
        expect(box?.width, await target.innerText()).toBeGreaterThanOrEqual(44);
      }
    });
  });
}

test('lets the keyboard skip to the content', async ({ page }) => {
  await page.goto('/');

  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();

  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('has no accessibility violations', async ({ page }) => {
  await page.goto('/');

  const { violations } = await new AxeBuilder({ page }).analyze();

  expect(violations).toEqual([]);
});

test('loads the photo', async ({ page }) => {
  await page.goto('/');

  const photo = page.getByRole('img', { name: 'Foto de Gabriel Pantoja' });
  await expect(photo).toHaveJSProperty('naturalWidth', 512);
});

test('draws the 3D scene behind the hero, hidden from screen readers', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page.locator('[aria-hidden="true"] canvas').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('keeps a static background', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('canvas')).toHaveCount(0);
  });
});

test('stays complete without WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto('/', { waitUntil: 'networkidle' });

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('reveals the sections while scrolling', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contact [data-reveal]');
  await expect(contact).toHaveCSS('opacity', '0');

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(contact).toHaveCSS('opacity', '1');
});

test('swaps the constellation for the list', async ({ page }) => {
  await page.goto('/');
  const constellation = page.getByTestId('constellation');
  await constellation.scrollIntoViewIfNeeded();
  await expect(constellation.locator('canvas')).toBeVisible();

  await page.getByRole('button', { name: 'Ver em lista' }).click();
  await expect(constellation).toHaveCount(0);
  await expect(page.locator('#skills dl')).not.toHaveClass(/sr-only/);
  await expect(page.getByRole('button', { name: 'Ver constelação' })).toBeVisible();
});

test.describe('skills on a phone', () => {
  test.use({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true });

  test('are a list', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.locator('#skills dt').first()).toBeVisible();
    await expect(page.getByTestId('constellation')).toHaveCount(0);
  });
});

for (const { path, lang, tagline } of [
  { path: '/en', lang: 'en', tagline: 'Focused on scalable solution' },
  { path: '/es', lang: 'es', tagline: 'Foco en soluciones escalable' },
]) {
  test.describe(path, () => {
    test('is served translated, with its own language tag', async ({ request }) => {
      const html = await (await request.get(path)).text();

      expect(html).toContain(`<html lang="${lang}"`);
      expect(html).toContain(tagline);
      expect(html).not.toMatch(phonePattern);
    });

    for (const width of [360, 768, 1280]) {
      test(`has no sideways scroll or violations at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBe(0);
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      });
    }
  });
}

test('switches language from the header', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'English' }).click();

  await expect(page).toHaveURL('/en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 2, name: 'Experience' })).toBeVisible();
});

test('returns 404 for an unknown language', async ({ request }) => {
  expect((await request.get('/fr')).status()).toBe(404);
});

test('has an icon, so the browser finds no missing file', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  await page.goto('/', { waitUntil: 'networkidle' });

  const href = await page.locator('link[rel="icon"]').getAttribute('href');
  expect((await page.request.get(href!)).ok()).toBe(true);
  expect(errors).toEqual([]);
});

for (const { path, file } of [
  { path: '/', file: 'pt.png' },
  { path: '/en', file: 'en.png' },
  { path: '/es', file: 'es.png' },
]) {
  test(`serves a link preview image for ${path}`, async ({ page, request }) => {
    await page.goto(path);

    const content = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(new URL(content!).pathname).toBe(`/og/${file}`);
    const image = await request.get(`/og/${file}`);
    expect(image.headers()['content-type']).toBe('image/png');
  });
}

test('lets search engines in', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Allow: /');
});
