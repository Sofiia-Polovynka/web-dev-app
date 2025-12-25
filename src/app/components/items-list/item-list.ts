import { Component, OnInit, OnDestroy } from '@angular/core'; 
import { Subscription } from 'rxjs'; 
import { WebItem } from '../../shared/models/web-item.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemsCard } from './item-card/items-card'; 
import { DataService } from '../../shared/services/data';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemsCard], 
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})

export class ItemsList implements OnInit, OnDestroy { 
  searchText: string = '';
  webItems: WebItem[] = [];

  private itemsSubscription!: Subscription; 

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.itemsSubscription = this.dataService.getItems().subscribe((data: WebItem[]) => {
      this.webItems = data; 
      console.log('Дані отримано через Observable:', this.webItems);
    });
  }

  onSearchChange(): void {
    this.dataService.searchItems(this.searchText); 
  }
 
  ngOnDestroy(): void {
    if (this.itemsSubscription) {
      this.itemsSubscription.unsubscribe(); 
      console.log('Відписка виконана успішно');
    }
  }

  handleItemSelected(selectedItem: any) {
    console.log('Обраний елемент:', selectedItem);
    alert('Ви обрали: ' + selectedItem.title); 
  }
}