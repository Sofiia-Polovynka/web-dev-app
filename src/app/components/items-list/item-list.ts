import { Component, OnInit } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { WebItem } from '../../shared/models/web-item.model';
import { ItemsCard } from './item-card/items-card'; 
import { DataService } from '../../shared/services/data';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemsCard, RouterModule], 
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})
export class ItemsList implements OnInit { 
  items$: Observable<WebItem[]> | undefined;
  searchText: string = '';
  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.items$ = this.dataService.getItems(); 
  }

  onSearchChange(): void {
    this.dataService.searchItems(this.searchText); 
  }
    handleItemSelected(selectedItem: any) {
    console.log('Обраний елемент:', selectedItem);
    alert('Ви обрали: ' + selectedItem.title); 
  }
}