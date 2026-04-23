import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([
    { 
      id: 1, 
      title: 'Setup project', 
      priority: 'high', 
      completed: false, 
      description: 'Initialize the Angular workspace', 
      dueDate: new Date(), 
      tags: ['angular', 'setup'] 
    },
    { 
      id: 2, 
      title: 'Review PRs', 
      priority: 'medium', 
      completed: true, 
      description: 'Review pending pull requests', 
      dueDate: new Date(), 
      tags: ['review', 'github'] 
    }
  ]);

  readonly tasks$ = this.tasksSubject.asObservable();
  readonly pendingTasks$ = this.tasks$.pipe(map(tasks => tasks.filter(t => !t.completed)));
  readonly completedCount$ = this.tasks$.pipe(map(tasks => tasks.filter(t => t.completed).length));

  getTasks(): Task[] {
    return [...this.tasksSubject.getValue()];
  }

  getTaskById(id: number): Task | undefined {
    return this.tasksSubject.getValue().find(t => t.id === id);
  }

  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = { ...task, id: Date.now() };
    const current = this.tasksSubject.getValue();
    this.tasksSubject.next([...current, newTask]);
  }

  updateTask(updated: Task): void {
    const tasks = this.tasksSubject.getValue().map(t => t.id === updated.id ? updated : t);
    this.tasksSubject.next(tasks);
  }

  deleteTask(id: number): void {
    const tasks = this.tasksSubject.getValue().filter(t => t.id !== id);
    this.tasksSubject.next(tasks);
  }

  markComplete(id: number): void {
    const task = this.getTaskById(id);
    if (task) {
      this.updateTask({ ...task, completed: true });
    }
  }
}
