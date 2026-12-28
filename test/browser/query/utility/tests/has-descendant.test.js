import { hasDescendantTests, setup } from '#cases/utility/tests/has-descendant.js';
import { expect, test } from '#test';

test.describe('QuerySet #hasDescendant', () => {
    test.beforeEach(setup);

    hasDescendantTests(([nodes, ...args]) => $(nodes).hasDescendant(...args));

    test.describe('node inputs', () => {
        test('works with DocumentFragment nodes', async ({ page }) => {
            expect(await page.evaluate(() => {
                const range = document.createRange();
                const fragment = range.createContextualFragment(
                    '<div></div>',
                );
                return $(fragment).hasDescendant('div');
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
                return $(shadow).hasDescendant('div');
            })).toBe(true);
        });

        test('works with Document nodes', async ({ page }) => {
            expect(await page.evaluate(() =>
                $(document).hasDescendant('div'))).toBe(true);
        });
    });

    test.describe('QuerySet inputs', () => {
        test('works with QuerySet filter', async ({ page }) => {
            expect(await page.evaluate(() => {
                const query = $('a');
                return $('div').hasDescendant(query);
            })).toBe(true);
        });
    });
});
