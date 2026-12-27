import { getValueTests, setup } from '#cases/attributes/attributes/get-value.js';
import { expect, test } from '#test';

test('reads and updates all selected values in native option order', async ({ page }) => {
    const result = await page.evaluate(() => {
        document.body.innerHTML = '<select multiple><option value="1">One</option>' +
            '<optgroup label="Group"><option value="2" disabled>Two</option></optgroup></select>';
        const select = $('select');
        const changes = [];
        select.get()[0].addEventListener('change', () => changes.push('change'));
        const multiple = select.setSelectedValues([2, '1']).getSelectedValues();
        $.setSelectedValues('select', []);
        const cleared = $.getSelectedValues('select');
        select.get()[0].multiple = false;
        $.setSelectedValues('select', [2, 1]);
        return { multiple, cleared, single: $.getSelectedValues('select'), changes };
    });

    expect(result).toEqual({ multiple: ['1', '2'], cleared: [], single: ['1'], changes: [] });
});

test.describe('#getValue', () => {
    test.beforeEach(setup);

    getValueTests((nodes) => $.getValue(nodes));

    test('works with HTMLElement nodes', async ({ page }) => {
        const value = await page.evaluate(() =>
            $.getValue(document.getElementById('test1')));

        expect(value).toBe('Test 1');
    });

    test('works with NodeList nodes', async ({ page }) => {
        const value = await page.evaluate(() =>
            $.getValue(document.querySelectorAll('input')));

        expect(value).toBe('Test 1');
    });

    test('works with HTMLCollection nodes', async ({ page }) => {
        const value = await page.evaluate(() =>
            $.getValue(document.body.children));

        expect(value).toBe('Test 1');
    });

    test('works with array nodes', async ({ page }) => {
        const value = await page.evaluate(() =>
            $.getValue([
                document.getElementById('test1'),
                document.getElementById('test2'),
            ]));

        expect(value).toBe('Test 1');
    });
});
