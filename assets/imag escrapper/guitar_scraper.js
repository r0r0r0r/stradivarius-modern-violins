const { chromium } = require('playwright-chromium');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const BASE_DIR = path.join(__dirname, 'guitar_assets');

const CATEGORIES = {
    'electric_guitars': 'https://www.sweetwater.com/c590--Electric_Guitars',
    'acoustic_guitars': 'https://www.sweetwater.com/c600--Acoustic_Guitars',
    'bass_guitars': 'https://www.sweetwater.com/c579--Bass_Guitars',
    'gig_bags': 'https://www.sweetwater.com/c930--Guitar_Gig_Bags',
    'hard_cases': 'https://www.sweetwater.com/c931--Guitar_Hard_Cases',
    'strings': 'https://www.sweetwater.com/c585--Guitar_Strings',
    'tuners': 'https://www.sweetwater.com/c935--Guitar_Tuners',
    'capos': 'https://www.sweetwater.com/c932--Guitar_Capos',
    'picks': 'https://www.sweetwater.com/c595--Guitar_Picks',
    'parts_hardware': 'https://www.sweetwater.com/c1070--Guitar_Parts'
};

async function downloadImage(url, folder, filename) {
    const dirPath = path.join(BASE_DIR, folder);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
    const filePath = path.join(dirPath, filename);
    const writer = fs.createWriteStream(filePath);

    try {
        const response = await axios({
            url,
            method: 'GET',
            responseType: 'stream',
            timeout: 10000
        });

        response.data.pipe(writer);

        return new Promise((resolve, reject) => {
            writer.on('finish', resolve);
            writer.on('error', reject);
        });
    } catch (error) {
        console.error(`Failed to download ${url}: ${error.message}`);
    }
}

async function scrapeCategory(browser, name, url) {
    console.log(`\nScraping category: ${name}...`);
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36'
    });
    const page = await context.newPage();

    try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
        
        // Wait for product grid to load
        await page.waitForTimeout(2000);

        // Extract high-res image URLs
        const imageUrls = await page.evaluate(() => {
            // Sweetwater often uses data-src or specific classes for product images
            const images = Array.from(document.querySelectorAll('img'));
            return images
                .map(img => img.getAttribute('data-src') || img.src)
                .filter(src => src && src.includes('media.sweetwater.com'))
                // Filter out small thumbnails if possible (Sweetwater URLs often have size parameters)
                .map(src => src.replace('/75/', '/750/').replace('/150/', '/750/').split('?')[0]);
        });

        const uniqueUrls = [...new Set(imageUrls)];
        console.log(`Found ${uniqueUrls.length} image candidates for ${name}.`);

        // Download top 20 images per category to be efficient
        const limit = 20;
        for (let i = 0; i < Math.min(uniqueUrls.length, limit); i++) {
            const imgUrl = uniqueUrls[i];
            const ext = path.extname(new URL(imgUrl).pathname) || '.jpg';
            const filename = `${name}_${i + 1}${ext}`;
            process.stdout.write(`Downloading ${filename}... `);
            await downloadImage(imgUrl, name, filename);
            process.stdout.write('Done\n');
        }

    } catch (error) {
        console.error(`Error scraping ${name}:`, error.message);
    } finally {
        await context.close();
    }
}

async function run() {
    console.log('Starting Master Guitar Assets Scraper...');
    const browser = await chromium.launch({ headless: true });

    for (const [name, url] of Object.entries(CATEGORIES)) {
        await scrapeCategory(browser, name, url);
    }

    await browser.close();
    console.log('\nAll categories processed.');
}

run();
