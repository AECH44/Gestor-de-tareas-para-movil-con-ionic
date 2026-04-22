import { Injectable } from '@angular/core';
import { Tasks } from 'src/app/dominio/models/tasks';

@Injectable({
  providedIn: 'root'
})
export class TasKservice {

  private storageKey = 'tasks';

  private tasks: Tasks[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private saveToStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }

  private loadFromStorage() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      this.tasks = JSON.parse(data);
    }
  }

  getAllTasks(): Tasks[] {
    return [...this.tasks];
  }

  getCompletedTasks(): Tasks[] {
    return this.tasks.filter(t => t.completed);
  }

  addTask(task: Tasks) {
    this.tasks.push(task);
    this.saveToStorage();
  }

  completeTask(id: number) {
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this.saveToStorage();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveToStorage();
  }
}