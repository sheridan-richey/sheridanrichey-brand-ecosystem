// Contact API security: validation, honeypot (no Resend required for these cases)
const { test, expect } = require('@playwright/test');

const validBody = {
  name: 'E2E Tester',
  email: 'e2e-security@example.com',
  subject: 'General Inquiry',
  message: 'Playwright contact API security test message.',
  newsletterSignup: false,
  source: 'e2e',
  _hp_company: '',
};

test.describe('Contact API security', () => {
  test('rejects invalid email with 400 and generic error', async ({ request }) => {
    const response = await request.post('/api/contact', {
      data: { ...validBody, email: 'not-valid' },
    });
    expect(response.status()).toBe(400);
    const json = await response.json();
    expect(json.error).toMatch(/invalid request/i);
    expect(json.submission).toBeUndefined();
  });

  test('rejects non-string name without 500', async ({ request }) => {
    const response = await request.post('/api/contact', {
      data: { ...validBody, name: { nested: true } },
    });
    expect(response.status()).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      error: expect.stringMatching(/invalid request/i),
    });
  });

  test('honeypot returns success without submission echo', async ({ request }) => {
    const response = await request.post('/api/contact', {
      data: { ...validBody, _hp_company: 'https://spam.example' },
    });
    expect(response.status()).toBe(200);
    const json = await response.json();
    expect(json.success).toBe(true);
    expect(json.submission).toBeUndefined();
  });

  test('contact form includes hidden honeypot field', async ({ page }) => {
    await page.goto('/contact');
    const honeypot = page.getByTestId('contact-honeypot');
    await expect(honeypot).toHaveCount(1);
    await expect(honeypot).toHaveAttribute('tabindex', '-1');
  });
});