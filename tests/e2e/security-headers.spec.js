// tests/e2e/security-headers.spec.js
const { test, expect } = require('@playwright/test');

const HSTS_EXPECTED = /max-age=63072000;\s*includeSubDomains/i;

test.describe('HTTP security headers', () => {
  test('homepage returns expected security headers', async ({ request }) => {
    const response = await request.get('/');
    expect(response.ok()).toBeTruthy();

    const headers = response.headers();

    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['permissions-policy']).toMatch(/camera=\(\)/);
    expect(headers['strict-transport-security']).toMatch(HSTS_EXPECTED);
    expect(headers['strict-transport-security'] || '').not.toMatch(/preload/i);

    const csp =
      headers['content-security-policy'] ||
      headers['content-security-policy-report-only'];
    expect(csp).toBeTruthy();
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("connect-src 'self'");
    expect(csp).toContain('frame-src');
    expect(csp).toContain('https://sheridanrichey.substack.com');

    expect(headers['access-control-allow-origin']).not.toBe('*');
  });

  test('blog index returns security headers', async ({ request }) => {
    const response = await request.get('/blog');
    expect(response.ok()).toBeTruthy();

    const headers = response.headers();
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['content-security-policy']).toBeTruthy();
    expect(headers['access-control-allow-origin']).not.toBe('*');
  });

  test('contact page returns security headers', async ({ request }) => {
    const response = await request.get('/contact');
    expect(response.ok()).toBeTruthy();

    const headers = response.headers();
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['content-security-policy']).toContain("form-action 'self'");
    expect(headers['access-control-allow-origin']).not.toBe('*');
  });

  test('homepage renders without CSP console violations', async ({ page }) => {
    const cspErrors = [];
    page.on('console', (msg) => {
      const text = msg.text();
      if (
        msg.type() === 'error' &&
        (/content security policy/i.test(text) ||
          /refused to .+ because it violates the document's content security policy/i.test(
            text
          ))
      ) {
        cspErrors.push(text);
      }
    });

    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    expect(cspErrors).toEqual([]);
  });
});