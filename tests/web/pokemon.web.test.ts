import { test, expect } from '../../fixtures/secretFixture';
import { readTestData } from '../../helpers/excelReader';
import * as fs from 'fs';
import * as path from 'path';

const IMAGES_DIR = path.resolve(__dirname, '../../images');

const data = readTestData();

test.describe('Pokemon Wikipedia Web Tests', () => {
  data.forEach(({ name }) => {
    test(`Wiki test for: ${name}`, { annotation: { type: 'Web', description: `Validate Wikipedia page for ${name}` } }, async ({ page, logSecret }) => {
      const pokemonName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

      await page.goto(`https://en.wikipedia.org/wiki/${pokemonName}`);

      await expect(page).toHaveTitle(new RegExp(pokemonName, 'i'));

      const artistLocator = page.locator('.infobox img').first();
      await expect(artistLocator).toBeVisible();

      const altText = await artistLocator.getAttribute('alt') ?? 'Artist info not available';
      console.log(`Artist for ${pokemonName}: ${altText}`);

      const imageSrc = await artistLocator.getAttribute('src') ?? '';
      const imageUrl = imageSrc.startsWith('//') ? `https:${imageSrc}` : imageSrc;

      const imageResponse = await page.request.get(imageUrl);
      expect(imageResponse.status()).toBe(200);

      const imageBuffer = await imageResponse.body();
      expect(imageBuffer.byteLength).toBeLessThan(500000);

      const ext = imageUrl.split('.').pop()?.split('?')[0] ?? 'png';
      const imagePath = path.join(IMAGES_DIR, `${name.toLowerCase()}.${ext}`);
      fs.writeFileSync(imagePath, imageBuffer);

      const savedStat = fs.statSync(imagePath);
      expect(savedStat.size).toBe(imageBuffer.byteLength);
      expect(savedStat.size).toBeLessThan(500000);

      console.log(`Test finished at: ${new Date().toISOString()}`);
    });
  });
});
