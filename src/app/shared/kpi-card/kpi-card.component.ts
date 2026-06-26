import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  templateUrl: './kpi-card.component.html',
  styleUrls: ['./kpi-card.component.css']
})
export class KpiCardComponent {
  
  @Input() title: string = '';

  @Output() cardClicked = new EventEmitter<string>();

onCardClick() {
  this.cardClicked.emit(this.title);
}

}