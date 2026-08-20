import { effect, Service, signal, computed } from '@angular/core';
import { TaskFilters, Task, TaskPriority } from '../models/task.model';

@Service()

export class TaskService {
    private tasksSignal = signal<Task[]>(this.loadFromLocalStorage());
    tasks = this.tasksSignal.asReadonly();
    filters = signal<TaskFilters>({
        search: '',
        priority: 'Todas',
        status: 'Todos'
    });
    filteredTasks = computed(() => {
        const tasks = this.tasksSignal();
        const { search, priority, status } = this.filters();

        return tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
            const matchesPriority = priority === 'Todas' || task.priority === priority;
            const matchesStatus = status === 'Todos' || task.status === status;
            return matchesSearch && matchesPriority && matchesStatus;

        })
    });

    status = computed(() => {
        const tasks = this.tasksSignal();
        const total = tasks.length;
        const completed = tasks.filter(task => task.status === 'Concluída').length;
        const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

        return { total, completed, progress };
    });

    constructor() {
        effect(() => {
            localStorage.setItem('smart-tasks', JSON.stringify(this.tasksSignal()));
        });
    }

    addTask(title: string, priority: TaskPriority) {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            priority,
            status: 'Pendente',
            createdAt: new Date()
        };

        this.tasksSignal.update(tasks => [...tasks, newTask]);
    }

    toggleTaskStatus(id: string) {
        this.tasksSignal.update(task => task.map(task => task.id === id ? { ...task, status: task.status === 'Pendente' ? 'Concluída' : 'Pendente' } : task));
    }

    deleteTask(id: string) {
        this.tasksSignal.update(tasks => tasks.filter(task => task.id !== id));
    }

    updateFilters(parcialFilters: Partial<TaskFilters>) {
        this.filters.update(filters => ({ ...filters, ...parcialFilters }));
    }

    resetFilters() {
        this.filters.set({
            search: '',
            priority: 'Todas',
            status: 'Todos'
        });
    }

    private loadFromLocalStorage(): Task[] {
        try {
            const data = localStorage.getItem('smart-tasks');
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.log("Falha ao carregar tarefas do localStorage:", error);
            return [];
        }
    }
}