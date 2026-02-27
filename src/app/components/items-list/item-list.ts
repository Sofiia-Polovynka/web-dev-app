import { Component, OnInit } from '@angular/core'; 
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
export class ItemsList implements OnInit {
  searchText: string = '';
  webItems: WebItem[] = []; 

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.webItems = this.dataService.getItems();
  }

  handleItemSelected(selectedItem: any) {
    console.log('Обраний елемент:', selectedItem);
    alert('Ви обрали: ' + selectedItem.title); 
  }

  get filteredItems() {
    return this.webItems.filter(item =>
      item.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }}