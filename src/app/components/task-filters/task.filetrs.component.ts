import { Component, computed, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TaskStatus, TaskPriority } from '../../models/task.model';

@Component({
    selector: 'app-task-filters',
    standalone: true,
    imports: [],
    templateUrl: './task.filters.component.html',
    styleUrl: './task.filters.component.css'
})

export class TaskFiltersComponent {
    private taskService = inject(TaskService);
    priorities: (TaskPriority | 'Todas')[] = ['Todas', 'Baixa', 'Média', 'Alta'];
    statuses: (TaskStatus | 'Todos')[] = ['Todos', 'Pendente', 'Concluída'];

    search = computed(() => this.taskService.filters().search);
    priority = computed(() => this.taskService.filters().priority);
    status = computed(() => this.taskService.filters().status);

    updateSearch(value: string) {
        this.taskService.updateFilters({ search: value });
    }

    updatePriority(value: TaskPriority | 'Todas') {
        this.taskService.updateFilters({ priority: value });
    }

    updateStatus(value: TaskStatus | 'Todos') {
        this.taskService.updateFilters({ status: value });
    }

    reset() {
        this.taskService.resetFilters();
    }
}