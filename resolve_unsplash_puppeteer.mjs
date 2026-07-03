import puppeteer from 'puppeteer';

const ids = [
  // Scratchpad 1
  'c314Gh8dXAo', // Hero background (man working on pipe in wall)
  '4mAcustUNPs', // About Hero background (adjustable wrench / pipe wrench)
  'jaP5ClBdIyU', // Drain cleaning (plumber repairs plumbing in bathroom)
  'C-oYJoIfgCs', // Water heater (person holding tools)
  'Vve7XkiUq_Y', // Leak detection (person opening faucet)
  'wzIjLL4KB-4', // Pipe repair (man working on pipe in cabinet)
  'Rf8OCRWVubE', // Emergency plumbing (water pouring from a pipe)
  'VAGbjhkxg6I', // Toilet repair (man working on a toilet)
  'n8PYmwR6hf4', // Kitchen plumbing (kitchen sink faucet)
  'bXfGnlaNuM0', // Bathroom plumbing (shower head)
  'KdOwLBmZAbI', // Company Story / team workers (workers repairing pipe on the ground)
  
  // Scratchpad 2
  'YU8bHfrz79g', // Frozen pipes winter tip (frozen pipes winter)
  'wpa4PI1DT_A', // Kitchen faucet tip (modern kitchen faucet)
  'E8HwjRc24OM', // Project: Kitchen remodel (kitchen remodel)
  'ii5IRyypPhs', // Project: Tankless water heater (tankless water heater wall mounted)
  '-cKMAqFaCWc', // Project: Sewer line repair (sewer line repair)
  'PibraWHb4h8', // Project: Luxury bathroom (luxury bathroom remodel)
  '3vlGNkDep4E', // Plumber van/truck (company story bg)

  // Team portraits
  'UuW4psOb388', // Portrait 1
  'ylfZM6-ok1U', // Portrait 2
  '2VI4kyU7cQ0', // Portrait 3
  'ovWUKV1btXk', // Portrait 4
  'KP1lfW7ipOk'  // Portrait 5
];

async function run() {
  console.log('Launching browser via Puppeteer...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
  });

  const page = await browser.newPage();
  
  // Set user agent and viewport to mimic a real desktop browser
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  await page.setViewport({ width: 1280, height: 800 });

  console.log('Resolving Unsplash Photo CDN URLs...');
  
  const results = {};

  for (const shortId of ids) {
    try {
      console.log(`Navigating to https://unsplash.com/photos/${shortId} ...`);
      await page.goto(`https://unsplash.com/photos/${shortId}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      
      // Let it wait a bit for images/JS
      await new Promise(r => setTimeout(r, 2000));
      
      // Extract the main image source or links starting with images.unsplash.com/photo-
      const cdnUrl = await page.evaluate(() => {
        // Look in meta/link tags first
        const imageSrcLink = document.querySelector('link[rel="image_src"]');
        if (imageSrcLink && imageSrcLink.href) {
          return imageSrcLink.href;
        }
        
        const ogImage = document.querySelector('meta[property="og:image"]');
        if (ogImage && ogImage.content) {
          return ogImage.content;
        }

        // Look for any image matching the CDN url pattern
        const imgs = Array.from(document.querySelectorAll('img'));
        for (const img of imgs) {
          if (img.src && img.src.includes('images.unsplash.com/photo-')) {
            return img.src;
          }
        }

        // Try links
        const links = Array.from(document.querySelectorAll('link'));
        for (const link of links) {
          if (link.href && link.href.includes('images.unsplash.com/photo-')) {
            return link.href;
          }
        }
        
        return null;
      });
      
      if (cdnUrl) {
        // Extract the photo-TIMESTAMP-HASH part
        const match = cdnUrl.match(/photo-([0-9a-fA-F-]+)/);
        if (match) {
          const photoId = 'photo-' + match[1];
          results[shortId] = photoId;
          console.log(`  ✓ RESOLVED: '${shortId}' => '${photoId}'`);
        } else {
          console.log(`  ✗ Found CDN URL but no photo ID match: ${cdnUrl}`);
        }
      } else {
        console.log(`  ✗ CDN URL not found on page for ID: ${shortId}`);
      }
    } catch (error) {
      console.log(`  ✗ Error resolving ID ${shortId}: ${error.message}`);
    }
    
    // brief timeout between requests
    await new Promise(r => setTimeout(r, 1000));
  }

  await browser.close();
  console.log('\n--- ALL RESULTS ---');
  console.log(JSON.stringify(results, null, 2));
}

run().catch(console.error);
