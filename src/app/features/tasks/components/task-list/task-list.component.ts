import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../../../services/task.service';
import { TaskCardComponent } from '../task-card/task-card.component';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  template: `
    <div class="list-container">
      <div class="header">
        <h1>My Tasks</h1>
        <div class="stats">
          <span class="stat-badge">Pending: {{ (taskService.pendingTasks$ | async)?.length }}</span>
          <span class="stat-badge success">Completed: {{ taskService.completedCount$ | async }}</span>
        </div>
      </div>
      
      <div class="tasks-grid" *ngIf="(taskService.tasks$ | async) as tasks">
        <app-task-card 
          *ngFor="let task of tasks; trackBy: trackById" 
          [task]="task"
          (taskComplete)="handleComplete($event)"
          (taskDeleted)="handleDelete($event)">
        </app-task-card>
        
        <div class="empty-state" *ngIf="tasks.length === 0">
          Oops! No tasks found. Time to add some!
        </div>
      </div>
    </div>
  `,
  styles: [`
    .list-container { max-width: 800px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .header h1 { font-size: 2rem; color: #2c3e50; margin: 0; }
    .stats { display: flex; gap: 1rem; }
    .stat-badge { background: #ecf0f1; padding: 0.5rem 1rem; border-radius: 20px; font-weight: 600; color: #34495e; font-size: 0.9rem; }
    .stat-badge.success { background: #d5f5e3; color: #27ae60; }
    .tasks-grid { display: grid; gap: 1rem; }
    .empty-state { text-align: center; padding: 4rem; color: #7f8c8d; background: #fff; border-radius: 8px; border: 2px dashed #bdc3c7; }
  `]
})
export class TaskListComponent {
  taskService = inject(TaskService);

  trackById(index: number, task: Task): number {
    return task.id;
  }

  handleComplete(taskId: number): void {
    this.taskService.markComplete(taskId);
  }

  handleDelete(taskId: number): void {
    if(confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(taskId);
    }
  }
}
