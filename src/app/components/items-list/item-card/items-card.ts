import { Component, Input } from '@angular/core';
import { WebItem } from '../../../shared/models/web-item.model';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './items-card.html',
  styleUrl: './items-card.css'
})

export class ItemsCard {
  @Input() item!: WebItem;


  isRecentUpdate(date: Date): boolean {
    const now = new Date();
    const release = new Date(date);
    const diffTime = Math.abs(now.getTime() - release.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 90;
  }
}