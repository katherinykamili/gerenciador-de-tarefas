import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskFiltersComponent } from "./components/task-filters/task.filetrs.component";
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [CommonModule, TaskFiltersComponent, MatToolbarModule, MatIconModule,],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Eu estou estudando Angular 22 e estou amando');
}
