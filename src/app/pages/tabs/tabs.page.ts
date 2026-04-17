import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false
})
export class TabsPage implements OnInit {
    public appPages = [
    { title: 'Home', url: 'listTask', icon: 'home' },
    { title: 'Create', url: 'createTask', icon: 'paper-plane' },
    { title: 'completed', url: 'completedTask', icon: 'checkmark'}

  ];

  constructor() { }

  ngOnInit() {
  }

}
