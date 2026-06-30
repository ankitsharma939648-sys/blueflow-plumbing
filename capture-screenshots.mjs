import puppeteer from 'puppeteer';
import { mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCREENSHOT_DIR = join(__dirname, 'portfolio-screenshots');
const BASE_URL = 'http://localhost:3000';

const pages = [
  { name: 'homepage', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'services', path: '/services' },
  { name: 'contact', path: '/contact' },
  { name: 'service-drain-cleaning', path: '/services/drain-cleaning' },
  { name: 'service-water-heater', path: '/services/water-heater-installation' },
  { name: 'service-leak-detection', path: '/services/leak-detection' },
  { name: 'service-pipe-repair', path: '/services/pipe-repair' },
  { name: 'service-emergency', path: '/services/emergency-plumbing' },
  { name: 'service-toilet-repair', path: '/services/toilet-repair' },
  { name: 'service-kitchen', path: '/services/kitchen-plumbing' },
  { name: 'service-bathroom', path: '/services/bathroom-plumbing' },
  { name: 'privacy', path: '/privacy' },
  { name: 'terms', path: '/terms' },
  { name: 'sitemap', path: '/sitemap' },
];

async function captureScreenshots() {
  await mkdir(SCREENSHOT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
    defaultViewport: null,
  });

  const page = await browser.newPage();

  // Disable animations for clean screenshots
  await page.evaluateOnNewDocument(() => {
    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
    `;
    document.addEventListener('DOMContentLoaded', () => {
      document.head.appendChild(style);
    });
  });

  for (const pg of pages) {
    console.log(`\nCapturing: ${pg.name} (${pg.path})`);

    // Desktop full-page screenshot (1920px)
    await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
    try {
      await page.goto(`${BASE_URL}${pg.path}`, { waitUntil: 'networkidle2', timeout: 30000 });
    } catch (e) {
      console.log(`  Warning: timeout for ${pg.path}, proceeding anyway`);
    }
    await new Promise(r => setTimeout(r, 1500)); // wait for lazy images

    // Scroll to bottom to trigger all lazy elements, then back to top
    await autoScroll(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 500));

    await page.screenshot({
      path: join(SCREENSHOT_DIR, `${pg.name}-desktop.png`),
      fullPage: true,
      type: 'png',
    });
    console.log(`  ✓ Desktop: ${pg.name}-desktop.png`);

    // Desktop viewport-only (above the fold)
    await page.screenshot({
      path: join(SCREENSHOT_DIR, `${pg.name}-desktop-fold.png`),
      fullPage: false,
      type: 'png',
    });
    console.log(`  ✓ Desktop fold: ${pg.name}-desktop-fold.png`);

    // Mobile full-page screenshot (375px)
    await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
    try {
      await page.goto(`${BASE_URL}${pg.path}`, { waitUntil: 'networkidle2', timeout: 30000 });
    } catch (e) {
      console.log(`  Warning: timeout for mobile ${pg.path}, proceeding anyway`);
    }
    await new Promise(r => setTimeout(r, 1500));
    await autoScroll(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 500));

    await page.screenshot({
      path: join(SCREENSHOT_DIR, `${pg.name}-mobile.png`),
      fullPage: true,
      type: 'png',
    });
    console.log(`  ✓ Mobile: ${pg.name}-mobile.png`);

    // Mobile viewport-only (above the fold)
    await page.screenshot({
      path: join(SCREENSHOT_DIR, `${pg.name}-mobile-fold.png`),
      fullPage: false,
      type: 'png',
    });
    console.log(`  ✓ Mobile fold: ${pg.name}-mobile-fold.png`);
  }

  // Capture specific sections of the homepage at desktop
  console.log('\nCapturing homepage sections...');
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  try {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2', timeout: 30000 });
  } catch (e) { /* ignore */ }
  await new Promise(r => setTimeout(r, 2000));
  await autoScroll(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 500));

  // Take sectional screenshots by scrolling through the page
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  const viewportHeight = 1080;
  let sectionIndex = 0;

  for (let scrollY = 0; scrollY < totalHeight; scrollY += viewportHeight - 100) {
    await page.evaluate((y) => window.scrollTo(0, y), scrollY);
    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({
      path: join(SCREENSHOT_DIR, `homepage-section-${String(sectionIndex).padStart(2, '0')}.png`),
      fullPage: false,
      type: 'png',
    });
    sectionIndex++;
  }
  console.log(`  ✓ Captured ${sectionIndex} homepage sections`);

  await browser.close();
  console.log(`\n✅ All screenshots saved to: ${SCREENSHOT_DIR}`);
  console.log(`Total files captured: ${pages.length * 4 + sectionIndex}`);
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });
}

captureScreenshots().catch(console.error);
