// ...existing code...
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const searchButton = document.getElementById('searchButton');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

function save() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render(filter = '') {
    const q = String(filter || '').trim().toLowerCase();
    taskList.innerHTML = '';
    tasks.forEach((task, idx) => {
        if (q && !task.text.toLowerCase().includes(q)) return;
        const li = document.createElement('li');
        li.className = 'task-item' + (task.done ? ' done' : '');
        li.innerHTML = `
            <span class="task-text">${escapeHtml(task.text)}</span>
            <div class="actions">
                <button class="btn-toggle" title="Toggle complete">✓</button>
                <button class="btn-delete" title="Delete">✕</button>
            </div>
        `;
        // toggle complete
        li.querySelector('.btn-toggle').addEventListener('click', () => {
            tasks[idx].done = !tasks[idx].done;
            save();
            render(q);
        });
        // delete
        li.querySelector('.btn-delete').addEventListener('click', () => {
            tasks.splice(idx, 1);
            save();
            render(q);
        });
        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.unshift({ text, done: false });
    save();
    taskInput.value = '';
    render();
    taskInput.focus();
}

function searchTask() {
    render(taskInput.value);
}

addButton.addEventListener('click', addTask);
searchButton.addEventListener('click', searchTask);

// keyboard support: Enter to add, Escape to clear search
taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
    if (e.key === 'Escape') { taskInput.value = ''; render(); }
});

// initial render
render();
// ...existing code...