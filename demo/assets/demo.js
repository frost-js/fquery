const $ = globalThis.fQuery;
const storageKey = 'fquery-task-board';
const board = $('#board');
const editor = $.findOne('#editor');
const template = $($.findOne('#task-template').content.firstElementChild);
const samples = [
    { title: 'Check the mobile layout', notes: 'Test the navigation and checkout on a small screen.', priority: 'High', status: 'todo' },
    { title: 'Update the help page', notes: 'Add the new returns policy and contact details.', priority: 'Low', status: 'todo' },
    { title: 'Fix the search filters', notes: 'Keep the selected filters when visitors go back.', priority: 'High', status: 'doing' },
    { title: 'Write release notes', notes: 'Include screenshots of the new checkout.', priority: 'Medium', status: 'doing' },
    { title: 'Compress product photos', notes: 'Export smaller images for the catalogue.', priority: 'Medium', status: 'done' },
    { title: 'Review the launch checklist', notes: '', priority: 'Low', status: 'done' },
];

let dragging;
let editing;
let previousTasks;
let tasks = loadTasks();

function clearFilters() {
    $('#search').setValue('');
    $('#filter').setValue('');
}

function endDrag() {
    dragging = null;
    board.find('.drop-target').removeClass('drop-target');
}

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(saved) && saved.every((task) =>
            typeof task?.title === 'string' && typeof task.notes === 'string' &&
            ['todo', 'doing', 'done'].includes(task.status) &&
            ['High', 'Medium', 'Low'].includes(task.priority),
        )) {
            return saved;
        }
    } catch {
        $('#storage').setText('Browser storage unavailable');
    }

    return samples.map((task) => ({ ...task, sample: true }));
}

function openEditor(task, status = 'todo') {
    editing = task;
    $('#editor-title').setText(task ? 'Edit task' : 'New task');
    $('#task-title').setValue(task?.title ?? '');
    $('#task-notes').setValue(task?.notes ?? '');
    $('#task-status').setValue(task?.status ?? status);
    $('#task-priority').setValue(task?.priority ?? 'Medium');
    $('#delete').setProperty('hidden', !task);
    $('#save').setText(task ? 'Save changes' : 'Create task');
    editor.showModal();
}

function render(focusTask) {
    const search = $('#search').getValue().trim().toLowerCase();
    const priority = $('#filter').getValue();
    const filtered = tasks.filter((task) =>
        (!priority || task.priority === priority) &&
        `${task.title} ${task.notes}`.toLowerCase().includes(search),
    );
    const done = tasks.filter((task) => task.status === 'done').length;

    $('#progress').setProperty({ max: tasks.length || 1, value: done });
    $('#summary').setText(`${done} of ${tasks.length} complete` + (search || priority ? ` · ${filtered.length} matching` : ''));
    $('#clear-filters').setProperty('hidden', !search && !priority);
    $('#clear-samples').setProperty('hidden', !tasks.some((task) => task.sample));

    board.find('.lane').each((lane) => {
        const status = $.getDataset(lane, 'status');
        const items = filtered.filter((task) => task.status === status);
        const list = $(lane).find('.tasks').empty();
        $(lane).find('.count').setText(items.length);

        for (const task of items) {
            const card = template.clone().setData('task', task);
            card.find('.task-title').setText(task.title);
            card.find('.task-notes').setText(task.notes);
            card.find('.priority').setDataset('priority', task.priority).setText(task.priority);
            list.append(card);

            if (task === focusTask) {
                card.focus();
            }
        }

        if (!items.length) {
            list.append($.create('p', {
                class: ['small', 'text-body-secondary', 'text-center', 'my-3'],
                text: search || priority ? 'No matches' : 'No tasks yet',
            }));
        }
    });
}

function saveTasks(next, { message, focusTask } = {}) {
    previousTasks = message ? tasks : null;
    tasks = next;

    try {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
        $('#storage').setText('Saved in this browser');
    } catch {
        $('#storage').setText('Changes will be lost on reload');
    }

    $('#notice').setProperty('hidden', !message);
    $('#message').setText(message || '');
    render(focusTask);
}

$('#search').addEvent('input', () => render());
$('#filter').addEvent('change', () => render());
$('#clear-filters').addEvent('click', () => {
    clearFilters();
    render();
    $('#search').focus();
});

$('#new-task').addEvent('click', () => openEditor());
board.addEventDelegate('click', '.add-task', (event) => {
    openEditor(null, $(event.currentTarget).closest('.lane').getDataset('status'));
});
board.addEventDelegate('click', '.task', (event) => {
    openEditor($.getData(event.currentTarget, 'task'));
});

$('#cancel').addEvent('click', () => editor.close());
$('#task-form').addEvent('submit', (event) => {
    event.preventDefault();
    const fields = $(event.currentTarget).serializeArray();
    const task = Object.fromEntries(fields.map(({ name, value }) => [name, value.trim()]));
    const next = editing ? tasks.map((item) => item === editing ? task : item) : [task, ...tasks];

    editor.close();
    clearFilters();
    saveTasks(next, { focusTask: task });
});

$('#delete').addEvent('click', () => {
    editor.close();
    saveTasks(tasks.filter((task) => task !== editing), { message: 'Task deleted.' });
    $('#undo').focus();
});
$('#clear-samples').addEvent('click', () => {
    saveTasks(tasks.filter((task) => !task.sample), { message: 'Sample tasks cleared.' });
    $('#undo').focus();
});
$('#undo').addEvent('click', () => {
    saveTasks(previousTasks);
    $('#new-task').focus();
});

board.addEventDelegate('dragstart', '.task', (event) => {
    dragging = $.getData(event.currentTarget, 'task');
    event.dataTransfer.setData('text/plain', dragging.title);
    event.dataTransfer.effectAllowed = 'move';
});
board.addEventDelegate('dragover', '.lane', (event) => {
    if (dragging) {
        event.preventDefault();
        board.find('.drop-target').removeClass('drop-target');
        $(event.currentTarget).addClass('drop-target');
    }
});
board.addEventDelegate('drop', '.lane', (event) => {
    if (!dragging) {
        return;
    }

    event.preventDefault();
    const status = $.getDataset(event.currentTarget, 'status');
    if (dragging.status !== status) {
        const moved = { ...dragging, status };
        saveTasks(tasks.map((item) => item === dragging ? moved : item));
    }

    endDrag();
});
board.addEvent('dragend', endDrag);

$('[data-demo-theme]').addEvent('change', (event) => {
    const theme = $.getValue(event.currentTarget);
    if (theme === 'system') {
        $(document.documentElement).removeAttribute('data-ui-theme');
    } else {
        $(document.documentElement).setAttribute('data-ui-theme', theme);
    }
});

render();
