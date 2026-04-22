import { Component, OnInit } from '@angular/core';
import { ViewDidEnter, ViewWillEnter, ViewWillLeave } from '@ionic/angular';
import { Tasks } from 'src/app/dominio/models/tasks';  
import { TasKservice } from 'src/app/infractruture/services/tas-kservice';


@Component({
  selector: 'app-list-task',
  templateUrl: './list-task.page.html',
  styleUrls: ['./list-task.page.scss'],
  standalone: false
})
export class ListTaskPage implements ViewDidEnter{

  tasks: Tasks[] = []
  
  constructor(private service: TasKservice) { }

  ionViewDidEnter(){
    this.loadTasks()
  }

  loadTasks() {
    this.tasks = this.service.getAllTasks();
  }

  completeTask(id: number) {
    this.service.completeTask(id)
    this.loadTasks()
  }

  deleteTask(id: number) {
    this.service.deleteTask(id)
    this.loadTasks()
  }


}
