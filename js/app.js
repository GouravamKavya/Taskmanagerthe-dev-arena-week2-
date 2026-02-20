const App = {
    tasks: Storage.getTasks(),
    currentFilter: 'all',

    init() {
        this.bindEvents();
        UI.renderTasks(this.tasks, this.currentFilter);
    },

    bindEvents() {
        document.getElementById('taskForm').addEventListener('submit', e => {
            e.preventDefault();

            const text = document.getElementById('taskInput').value;
            const priority = document.getElementById('priority').value;
            const dueDate = document.getElementById('dueDate').value;

            if (!Utils.validateInput(text)) return;

            this.addTask(text, priority, dueDate);
            e.target.reset();
        });

        document.querySelectorAll('.filters button').forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentFilter = btn.dataset.filter;
                UI.renderTasks(this.tasks, this.currentFilter);
            });
        });

        document.getElementById('clearCompleted')
            .addEventListener('click', () => {
                this.tasks = Storage.clearCompleted(this.tasks);
                Storage.saveTasks(this.tasks);
                UI.renderTasks(this.tasks, this.currentFilter);
            });

        document.getElementById('themeToggle')
            .addEventListener('click', () => {
                document.body.classList.toggle('dark');
            });
    },

    addTask(text, priority, dueDate) {
        const newTask = {
            id: Utils.generateId(),
            text,
            priority,
            dueDate,
            completed: false
        };

        this.tasks.push(newTask);
        Storage.saveTasks(this.tasks);
        UI.renderTasks(this.tasks, this.currentFilter);
    },

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        Storage.saveTasks(this.tasks);
        UI.renderTasks(this.tasks, this.currentFilter);
    },

    toggleTask(id) {
        this.tasks = this.tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        Storage.saveTasks(this.tasks);
        UI.renderTasks(this.tasks, this.currentFilter);
    }
};

App.init();
