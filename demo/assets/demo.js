const $ = globalThis.fQuery;
const form = $('#registration');
const result = $('#result');
const promptText = result.getText();

const updateBadge = () => {
    $('#badge-name').setText($('#name').getValue().trim() || 'Guest');
    $('#badge-track').setText($('#track').getValue());
    $('#badge-access').setText($('[name="workshop"]').getProperty('checked') ? 'Conference + workshop' : 'Conference only');
    result.setText(promptText);
};

form.addEvent('input', updateBadge);
form.addEvent('reset', () => {
    // Native controls reset after the event handler returns.
    requestAnimationFrame(updateBadge);
});
form.addEvent('submit', (event) => {
    event.preventDefault();
    result.setText(form.serialize());
});

$('[data-demo-theme]').addEvent('change', (event) => {
    const theme = $.getValue(event.currentTarget);
    if (theme === 'system') {
        $(document.documentElement).removeAttribute('data-ui-theme');
    } else {
        $(document.documentElement).setAttribute('data-ui-theme', theme);
    }
});

updateBadge();
