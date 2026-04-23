import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" [ngClass]="['priority-' + task.priority, task.completed ? 'completed' : '']">
      <div class="card-header">
        <h3>{{ task.title }}</h3>
        <span class="badge" [class.badge-high]="task.priority === 'high'" 
              [class.badge-medium]="task.priority === 'medium'" 
              [class.badge-low]="task.priority === 'low'">
          {{ task.priority | titlecase }}
        </span>
      </div>
      <p class="description">{{ task.description }}</p>
      <div class="meta">
        <span class="date">📅 {{ task.dueDate | date:'mediumDate' }}</span>
        <div class="tags">
          <span class="tag" *ngFor="let tag of task.tags">#{{ tag }}</span>
        </div>
      </div>
      <div class="actions">
        <button [disabled]="task.completed" (click)="onComplete()" class="btn btn-primary">
          {{ task.completed ? 'Done ✅' : 'Mark Complete' }}
        </button>
        <button (click)="onDelete()" class="btn btn-danger">Delete</button>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: white;
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      border-left: 4px solid transparent;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .card:hover { align-items: start; transform: translateY(-2px); box-shadow: 0 6px 12px rgba(0,0,0,0.1); }
    .priority-high { border-left-color: #e74c3c; }
    .priority-medium { border-left-color: #f39c12; }
    .priority-low { border-left-color: #2ecc71; }
    .completed { opacity: 0.7; }
    .completed h3 { text-decoration: line-through; color: #7f8c8d; }
    
    .card-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem; }
    .card-header h3 { margin: 0; font-size: 1.2rem; color: #2c3e50; }
    .badge { padding: 4px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; }
    .badge-high { background: #fee; color: #e74c3c; }
    .badge-medium { background: #fdf2e9; color: #e67e22; }
    .badge-low { background: #eafeea; color: #27ae60; }
    
    .meta { display: flex; justify-content: space-between; align-items: center; margin: 1rem 0; font-size: 0.85rem; color: #7f8c8d; }
    .tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .tag { background: #ecf0f1; padding: 2px 6px; border-radius: 4px; }
    
    .actions { display: flex; gap: 0.5rem; margin-top: 1.5rem; }
    .btn { padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; font-weight: 500; }
    .btn-primary { background: #3498db; color: white; }
    .btn-primary:disabled { background: #bdc3c7; cursor: not-allowed; }
    .btn-danger { background: transparent; color: #e74c3c; border: 1px solid #e74c3c; }
    .btn-danger:hover { background: #e74c3c; color: white; }
  `]
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  @Output() taskComplete = new EventEmitter<number>();
  @Output() taskDeleted = new EventEmitter<number>();

  onComplete(): void {
    this.taskComplete.emit(this.task.id);
  }

  onDelete(): void {
    this.taskDeleted.emit(this.task.id);
  }
}
