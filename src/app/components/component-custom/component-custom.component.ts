import { Component, OnChanges, OnInit, Input, SimpleChanges, OnDestroy} from '@angular/core';

@Component({
  selector: 'app-component-custom',
  templateUrl: './component-custom.component.html',
  styleUrls: ['./component-custom.component.scss'],
})
export class ComponentCustomComponent  implements OnInit, OnChanges, OnDestroy {

  @Input()  variable!: boolean

  constructor() { 
    console.log("desde el constructor ");
  }

  ngOnInit() {
    console.log("desde el ngOnInit ");
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['variable']) {
      console.log("Valor ", changes['variable'].currentValue);
  }  }

  ngOnDestroy(): void {
    console.log("DESTRUIDO");
  }

}
