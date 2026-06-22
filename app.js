let tasks = [];

function loadTasks() {
    const saved = localStorage.getItem('tasks');
    tasks = saved ? JSON.parse(saved) : [];
    render();
}

function render() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    let doneCount = 0;
    tasks.forEach((task, index) => {
        if (task.done) doneCount++;
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="${task.done ? 'done' : ''}">${task.text}</span>
            <div>
                <button onclick="toggleTask(${index})">✅</button>
                <button onclick="deleteTask(${index})">🗑️</button>
            </div>
        `;
        list.appendChild(li);
    });
    document.getElementById('total').innerText = tasks.length;
    document.getElementById('done').innerText = doneCount;
    document.getElementById('rate').innerText = tasks.length ? Math.round(doneCount/tasks.length*100) + '%' : '0%';
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim()) {
        tasks.push({ text: input.value, done: false });
        input.value = '';
        render();
    }
}

function toggleTask(index) { tasks[index].done = !tasks[index].done; render(); }
function deleteTask(index) { tasks.splice(index, 1); render(); }

window.onload = loadTasks;