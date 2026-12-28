import { setup, withDescendantTests } from '#cases/traversal/filter/with-descendant.js';
import { expect, test } from '#test';

test.describe('#withDescendant', () => {
    test.beforeEach(setup);

    withDescendantTests((args) => $.withDescendant(...args).map((node) => node.id));

    test('returns no nodes for empty elements without a filter', async ({ page }) => {
        const ids = await page.evaluate(() =>
            $.withDescendant('#div2, #div4').map((node) => node.id));

        expect(ids).toEqual([]);
    });

    test.describe('node inputs', () => {
        test('works with HTMLElement nodes', async ({ page }) => {
            const ids = await page.evaluate(() =>
                $.withDescendant(document.getElementById('div1'), 'a').map((node) => node.id));

            expect(ids).toEqual([
                'div1',
            ]);
        });

        test('works with NodeList nodes', async ({ page }) => {
            const ids = await page.evaluate(() =>
                $.withDescendant(document.querySelectorAll('div'), 'a').map((node) => node.id));

            expect(ids).toEqual([
                'div1',
                'div3',
            ]);
        });

        test('works with HTMLCollection nodes', async ({ page }) => {
            const ids = await page.evaluate(() =>
                $.withDescendant(document.body.children, 'a').map((node) => node.id));

            expect(ids).toEqual([
                'div1',
                'div3',
            ]);
        });

        test('works with DocumentFragment nodes', async ({ page }) => {
            const ids = await page.evaluate(() => {
                const range = document.createRange();
                const fragment = range.createContextualFragment('<div></div>');
                fragment.id = 'fragment';

                return $.withDescendant(fragment, 'div').map((node) => node.id);
            });

            expect(ids).toEqual([
                'fragment',
            ]);
        });

        test('works with ShadowRoot nodes', async ({ page }) => {
            const ids = await page.evaluate(() => {
                const div = document.createElement('div');
                const shadow = div.attachShadow({ mode: 'open' });
                const range = document.createRange();
                const fragment = range.createContextualFragment('<div></div>');

                shadow.appendChild(fragment);
                shadow.id = 'shadow';

                return $.withDescendant(shadow, 'div').map((node) => node.id);
            });

            expect(ids).toEqual([
                'shadow',
            ]);
        });

        test('works with Document nodes', async ({ page }) => {
            const ids = await page.evaluate(() =>
                $.withDescendant(document, 'div').map((node) => node.id));

            expect(ids).toEqual([
                'document',
            ]);
        });

        test('works with array nodes', async ({ page }) => {
            const ids = await page.evaluate(() =>
                $.withDescendant([
                    document.getElementById('div1'),
                    document.getElementById('div2'),
                    document.getElementById('div3'),
                    document.getElementById('div4'),
                ], 'a').map((node) => node.id));

            expect(ids).toEqual([
                'div1',
                'div3',
            ]);
        });
    });
});
