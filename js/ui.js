const UI = {
    renderTasks(tasks, filter) {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';

        const filteredTasks = tasks.filter(task => {
            if (filter === 'active') return !task.completed;
            if (filter === 'completed') return task.completed;
            return true;
        });

        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.draggable = true;

            li.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <span>${task.text}</span>
                <small>${task.priority} | ${task.dueDate || ''}</small>
                <button class="delete">Delete</button>
            `;

            li.querySelector('input').addEventListener('change', () => {
                App.toggleTask(task.id);
            });

            li.querySelector('.delete').addEventListener('click', () => {
                App.deleteTask(task.id);
            });

            taskList.appendChild(li);
        });

        UI.updateStats(tasks);
    },

    updateStats(tasks) {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const active = total - completed;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('activeTasks').textContent = active;
    }
};
