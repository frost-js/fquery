import { expect, test } from '#test';

test('containsNode accepts inclusive and nullable node pairs without named-property collisions', async ({ page }) => {
    const state = await page.evaluate(() => {
        const parent = document.createElement('form');
        parent.innerHTML = '<input name="contains">Text';
        const text = parent.lastChild;
        return [
            $.containsNode(parent, text),
            $.containsNode(parent, parent),
            $.containsNode(text, parent),
            $.containsNode(null, text),
            $.containsNode(parent, null),
        ];
    });
    expect(state).toEqual([true, true, false, false, false]);
});
