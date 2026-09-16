import {test,expect} from '@playwright/test';
import {config,combinations,imagePath,initialSelection} from '../src/config.js';
import {estimate} from '../src/pricing.js';
test('all 27 images preload, switch without requests, and preserve one image and its geometry',async({page})=>{
 const requests=[];page.on('request',r=>{if(r.url().endsWith('.webp'))requests.push(r.url());});
 await page.goto('/');await expect(page.getByRole('radio').first()).toBeEnabled();expect(requests).toHaveLength(27);
 await expect(page.locator('#kitchen-image')).toHaveAttribute('src',imagePath(initialSelection));
 await page.locator('input[name=cabinet][value=charcoal]').check({force:true});
 const box=await page.locator('#kitchen-image').boundingBox();
 for(const s of combinations){for(const g of config.groups)await page.locator(`input[name="${g.id}"][value="${s[g.id]}"]`).check({force:true});await expect(page.locator('#kitchen-image')).toHaveAttribute('src',imagePath(s));expect(await page.locator('#kitchen-image').evaluate(i=>i.complete&&i.naturalWidth===1600&&i.naturalHeight===1000)).toBeTruthy();expect(await page.locator('#kitchen-image').boundingBox()).toEqual(box);await expect(page.locator('img')).toHaveCount(1);}
 await page.getByRole('button',{name:'Reset',exact:true}).click();
 await expect(page.locator('#kitchen-image')).toHaveAttribute('src',imagePath(initialSelection));
 for(const g of config.groups)await expect(page.locator('input[name="'+g.id+'"][value="'+initialSelection[g.id]+'"]')).toBeChecked();
 expect(requests).toHaveLength(27);
});
test('price responds to every finish and size; invalid size blocks contact',async({page})=>{
 await page.goto('/');await expect(page.getByRole('radio').first()).toBeEnabled();
 expect(estimate(200,initialSelection)).toEqual({low:31500,high:38500,currency:'USD'});
 for(const g of config.groups)for(const o of g.options.slice(1)){expect(estimate(200,{...initialSelection,[g.id]:o.id}).low).toBeGreaterThan(31500);}
 await page.locator('#size').fill('300');await expect(page.locator('.price')).toHaveText('$47,250–$57,750');
 await page.locator('#size').fill('0');await expect(page.getByRole('alert')).toBeVisible();await expect(page.getByRole('button',{name:'Get My Detailed Estimate'})).toBeDisabled();
 await page.locator('#size').fill('');await expect(page.locator('.price')).toHaveText('Add your kitchen size');
 await page.locator('#size').fill('1501');await expect(page.getByRole('alert')).toBeVisible();
 await page.getByRole('button',{name:'Under 100',exact:true}).click();await expect(page.locator('#size')).toHaveValue('80');
});
test('preload failure disables controls and retry recovers',async({page})=>{
 await page.route('**/kitchen-white-quartz-oak.webp',r=>r.abort());await page.goto('/');await expect(page.getByRole('button',{name:'Try again'})).toBeVisible();await expect(page.getByRole('radio').first()).toBeDisabled();await page.unroute('**/kitchen-white-quartz-oak.webp');await page.getByRole('button',{name:'Try again'}).click();await expect(page.getByRole('radio').first()).toBeEnabled();
});
test('lead is gated and exports the actual configuration',async({page})=>{
 await page.goto('/');await expect(page.getByLabel('Email',{exact:true})).toHaveCount(0);await expect(page.getByRole('radio').first()).toBeEnabled();await page.getByRole('button',{name:'Use This Configuration'}).click();await page.getByRole('button',{name:'Get My Detailed Estimate'}).click();await page.getByLabel('Name',{exact:true}).fill('Morgan Ellis');await page.getByLabel('Email',{exact:true}).fill('morgan@example.com');await page.getByLabel('Phone',{exact:true}).fill('+1 555 123 4567');
 const promise=page.waitForEvent('download');await page.getByRole('button',{name:'Download My Estimate Request'}).click();const d=await promise;const stream=await d.createReadStream();let text='';for await(const chunk of stream)text+=chunk;const data=JSON.parse(text);expect(data.contact.name).toBe('Morgan Ellis');expect(data.kitchen.squareFeet).toBe(200);expect(data.kitchen.selections).toHaveLength(3);expect(data.estimate.low).toBe(31500);await expect(page.getByText('Your project, ready to share.')).toBeVisible();
});
test('mobile has no horizontal overflow and selected controls are keyboard accessible',async({page})=>{
 await page.setViewportSize({width:375,height:812});await page.goto('/');await expect(page.getByRole('radio').first()).toBeEnabled();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();await page.locator('input[name=cabinet]').first().focus();await page.keyboard.press('ArrowRight');await expect(page.locator('input[name=cabinet][value=oak]')).toBeChecked();await page.screenshot({path:'test-results/mobile.png',fullPage:true});
});
test('desktop visual check',async({page})=>{await page.setViewportSize({width:1440,height:1000});await page.goto('/');await expect(page.getByRole('radio').first()).toBeEnabled();await page.screenshot({path:'test-results/desktop.png',fullPage:true});});
