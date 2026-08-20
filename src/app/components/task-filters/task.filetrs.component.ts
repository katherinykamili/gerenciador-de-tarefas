import { Component, computed, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TaskStatus, TaskPriority } from '../../models/task.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-task-filters',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
    ],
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