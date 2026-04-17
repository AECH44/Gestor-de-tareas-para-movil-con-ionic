import { Injectable } from '@angular/core';
import { Tasks } from '../models/tasks';

@Injectable({
  providedIn: 'root',
})
export class TasKservice {

  tasks: Tasks[] = []
  tasksCompleted: Tasks[] = []


  getAllTasks(): Tasks[] {
    return this.tasks
  }

  getCompletedTasks(): Tasks[] {
    return this.tasksCompleted
  }


  addTask(newTask: Tasks) {
    this.tasks.push(newTask)
    this.tasks.forEach((eL) => {
      console.log(JSON.stringify(eL))
    });
}

deleteTask(id: number): void {
  this.tasks = this.tasks.filter(task => task.id !== id)
}

completeTask(id: number): void {
  const task = this.tasks.find(task => task.id === id)
  if (task) {
    task.completed = !task.completed
    this.updateTaskscompleted(task)
    this.tasks.forEach((eL) => {
      console.log(JSON.stringify(eL))
    });

  }
}

private updateTaskscompleted(task: Tasks) {
  if (task.completed) {
    if (!this.tasksCompleted.find(t => t.id === task.id)) {
      this.tasksCompleted.push(task)
    }
  } else {
    this.tasksCompleted = this.tasksCompleted.filter(t => t.id !== task.id);
  }
}

addTaskCompleted(taskCompleted: Tasks) {
  if(taskCompleted.completed && !this.tasksCompleted.find(t => t.id === taskCompleted.id)) {
    this.tasksCompleted.push(taskCompleted);
  }
}
}
