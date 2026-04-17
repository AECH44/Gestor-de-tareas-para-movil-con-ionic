import { Component, OnInit } from '@angular/core';
import { TasKservice } from 'src/app/services/tas-kservice';
import { Tasks } from 'src/app/models/tasks';

@Component({
  selector: 'app-create-task',
  templateUrl: './create-task.page.html',
  styleUrls: ['./create-task.page.scss'],
  standalone: false
})
export class CreateTaskPage implements OnInit {

  constructor(private service: TasKservice) { }

  titleTask: string = '';
  counterId: number = 1


  ngOnInit() {
  }

  addTaskFunction(){
    if(this.titleTask.trim() !== ''){
      const newTask: Tasks = {
        id: this.counterId++,
        name: this.titleTask,
        completed: false
      };
      this.service.addTask(newTask);
      this.titleTask = '';
    }
  }

}
