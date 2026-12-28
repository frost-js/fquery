import { expect, test } from '#test';

test.beforeEach(async ({ page }) => {
    await page.goto('/modules');
});

test('ESM initializes the DOM without creating globals', async ({ page }) => {
    const result = await page.evaluate(async () => {
        const { default: query } = await import('@fr0st/query');
        return {
            globals: ['$', 'fQuery'].filter((key) => key in window),
            context: query.getWindow() === window && query.getContext() === document,
            matches: query('body').get(0) === document.body,
        };
    });
    expect(result).toEqual({ globals: [], context: true, matches: true });
});

test('ESM leaves existing globals alone until explicitly registered', async ({ page }) => {
    const result = await page.evaluate(async () => {
        const previous = {};
        const namespace = {};
        window.$ = previous;
        window.fQuery = namespace;
        const { default: query } = await import('@fr0st/query');
        const untouched = window.$ === previous && window.fQuery === namespace;
        query.registerGlobals();
        query.registerGlobals();
        const registered = window.$ === query && window.fQuery === namespace;
        query.noConflict();
        return { untouched, registered, restored: window.$ === previous };
    });
    expect(result).toEqual({ untouched: true, registered: true, restored: true });
});

test('UMD exposes fQuery and restores the previous dollar alias', async ({ page }) => {
    await page.evaluate(() => window.$ = 'previous');
    await page.addScriptTag({ url: '/assets/fquery.js' });
    const result = await page.evaluate(() => {
        const registered = window.$ === window.fQuery;
        window.fQuery.noConflict();
        return { registered, dollar: window.$, context: window.fQuery.getContext() === document };
    });
    expect(result).toEqual({ registered: true, dollar: 'previous', context: true });
});

test('noConflict leaves a later owner of the dollar alias alone', async ({ page }) => {
    await page.addScriptTag({ url: '/assets/fquery.js' });
    expect(await page.evaluate(() => {
        window.$ = 'later';
        window.fQuery.noConflict();
        return window.$;
    })).toBe('later');
});
