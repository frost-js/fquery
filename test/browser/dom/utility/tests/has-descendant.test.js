import { hasDescendantTests, setup } from '#cases/utility/tests/has-descendant.js';
import { expect, test } from '#test';

test.describe('#hasDescendant', () => {
    test.beforeEach(setup);

    hasDescendantTests((args) => $.hasDescendant(...args));

    test.describe('node inputs', () => {
        test('works with HTMLElement nodes', async ({ page }) => {
            expect(await page.evaluate(() =>
                $.hasDescendant(document.getElementById('div1'), 'a'))).toBe(true);
        });

        test('works with HTMLCollection nodes', async ({ page }) => {
            expect(await page.evaluate(() =>
                $.hasDescendant(document.body.children, 'a'))).toBe(true);
        });

        test('works with NodeList nodes', async ({ page }) => {
            expect(await page.evaluate(() =>
                $.hasDescendant(document.querySelectorAll('div'), 'a'))).toBe(true);
        });

        test('works with DocumentFragment nodes', async ({ page }) => {
            expect(await page.evaluate(() => {
                const range = document.createRange();
                const fragment = range.createContextualFragment(
                    '<div></div>',
                );
                return $.hasDescendant(fragment, 'div');
            })).toBe(true);
        });

        test('works with ShadowRoot nodes', async ({ page }) => {
            expect(await page.evaluate(() => {
                const div = document.createElement('div');
                const shadow = div.attachShadow({ mode: 'open' });
                const range = document.createRange();
                const fragment = range.createContextualFragment(
                    '<div></div>',
                );
                shadow.appendChild(fragment);
                return $.hasDescendant(shadow, 'div');
            })).toBe(true);
        });

        test('works with Document nodes', async ({ page }) => {
            expect(await page.evaluate(() =>
                $.hasDescendant(document, 'div'))).toBe(true);
        });

        test('works with array nodes', async ({ page }) => {
            expect(await page.evaluate(() =>
                $.hasDescendant([
                    document.getElementById('div1'),
                    document.getElementById('div2'),
                    document.getElementById('div3'),
                    document.getElementById('div4'),
                ], 'a'))).toBe(true);
        });
    });
});
