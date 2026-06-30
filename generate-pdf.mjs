import puppeteer from 'puppeteer';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function generatePDF() {
  console.log('Launching browser to generate PDF...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
  });
  const page = await browser.newPage();
  
  // Set generous timeouts
  page.setDefaultTimeout(180000);
  page.setDefaultNavigationTimeout(180000);

  const htmlPath = join(__dirname, 'blueflow-portfolio.html');
  console.log(`Loading HTML from: ${htmlPath}`);
  
  // Use 'load' state and wait 5 seconds manually to ensure everything is rendered
  await page.goto(`file://${htmlPath}`, { waitUntil: 'load', timeout: 180000 });
  console.log('HTML loaded. Waiting 5 seconds for local images and styles to render...');
  await new Promise(r => setTimeout(r, 5000));

  console.log('Generating PDF with A4 print settings...');
  await page.pdf({
    path: join(__dirname, 'blueflow-portfolio.pdf'),
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0px',
      bottom: '0px',
      left: '0px',
      right: '0px',
    },
  });

  await browser.close();
  console.log('✅ PDF generated successfully as blueflow-portfolio.pdf');
}

generatePDF().catch(console.error);
