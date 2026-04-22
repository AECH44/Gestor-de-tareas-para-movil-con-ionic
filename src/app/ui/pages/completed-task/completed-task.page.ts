import { Component, OnInit } from '@angular/core';
import { ViewDidEnter } from '@ionic/angular';
import { Tasks } from 'src/app/dominio/models/tasks';
import { TasKservice } from 'src/app/infractruture/services/tas-kservice';

@Component({
  selector: 'app-completed-task',
  templateUrl: './completed-task.page.html',
  styleUrls: ['./completed-task.page.scss'],
  standalone: false
})
export class CompletedTaskPage implements ViewDidEnter {
  tasksCompleted: Tasks[] = []

  constructor(private service: TasKservice) { }

  ionViewDidEnter() {
    this.loadTasksCompleted()
  }


  loadTasksCompleted() {
    this.tasksCompleted = this.service.getCompletedTasks();
  }




}
