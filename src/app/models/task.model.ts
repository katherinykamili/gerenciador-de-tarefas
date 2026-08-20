description: string;export type TaskPriority = 'Baixa' | 'Média' | 'Alta';
export type TaskStatus = 'Pendente' | 'Concluída';

export interface Task {
    id: string;
    title: string;
    priority: TaskPriority;
    status: TaskStatus;
    createdAt: Date;
    }

export interface TaskFilters {
    priority: TaskPriority | 'Todas';
    search: string;
    status: TaskStatus | 'Todos';
}