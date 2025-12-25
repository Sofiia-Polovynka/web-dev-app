import { Component, Input, Output, EventEmitter } from '@angular/core'; 
import { WebItem } from '../../../shared/models/web-item.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './items-card.html',
  styleUrl: './items-card.css'
})

export class ItemsCard {
  @Input() item!: any; 

  @Output() selectItem = new EventEmitter<WebItem>();

  onDetailsClick(): void {
    this.selectItem.emit(this.item);
  }

  isRecentUpdate(date: Date): boolean {
    const now = new Date();
    const release = new Date(date);
    const diffTime = Math.abs(now.getTime() - release.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) <= 90;

    }
  }