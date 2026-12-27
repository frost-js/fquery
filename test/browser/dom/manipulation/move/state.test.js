import { expect, test } from '#test';

test.describe('Moving connected nodes', () => {
    for (const [method, order] of [
        ['before', 'abc'],
        ['after', 'bca'],
        ['append', 'bca'],
        ['prepend', 'abc'],
    ]) {
        test(`#${method} preserves focus and selection with native moves`, async ({ page }) => {
            const result = await page.evaluate((method) => {
                document.body.innerHTML = '<div id="a"><input value="Draft"></div><form><b id="b"></b><input name="moveBefore" id="c"></form>';
                const input = document.querySelector('#a input');
                input.focus();
                input.setSelectionRange(1, 4);
                const form = document.querySelector('form');
                const target = { before: form.firstChild, after: form.lastChild }[method] ?? form;
                $[method](target, document.querySelector('#a'));

                return {
                    native: typeof Element.prototype.moveBefore === 'function',
                    order: Array.from(form.children, (child) => child.id).join(''),
                    focused: document.activeElement === input,
                    selection: [input.selectionStart, input.selectionEnd],
                };
            }, method);

            expect(result.order).toBe(order);
            if (result.native) {
                expect(result.focused).toBe(true);
                expect(result.selection).toEqual([1, 4]);
            }
        });
    }

    test('supports cross-document adoption and moves without native support', async ({ page }) => {
        const result = await page.evaluate(() => {
            const other = document.implementation.createHTMLDocument();
            const node = other.createElement('span');
            other.body.append(node);
            const target = document.createElement('div');
            document.body.append(target);
            $.append(target, node);
            const adopted = node.parentNode === target && node.ownerDocument === document;

            delete Element.prototype.moveBefore;
            $(target).before(node);
            return { adopted, moved: node.nextSibling === target };
        });
        expect(result).toEqual({ adopted: true, moved: true });
    });
});
