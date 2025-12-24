import { Component } from '@angular/core';
import { WebItem } from '../../shared/models/web-item.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemsCard } from './item-card/items-card'; 

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemsCard], 
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})

export class ItemsList {
  searchText: string = ''
  webItems: WebItem[] = [
    {
      id: 1,
      title: 'Angular',
      developer: 'Google',
      releaseDate: new Date('2016-09-14'),
      category: 'Frontend Framework',
      version: '18.2.0',
      license: 'MIT',
      logoUrl: 'https://angular.io/assets/images/logos/angular/angular.svg',
      rating: 4.9,
      tags: ['web', 'framework', 'spa'],
      isStable: true
    }, 
    {
      id: 2,
      title: 'VS Code',
      developer: 'Microsoft',
      releaseDate: new Date('2015-04-29'),
      category: 'Code Editor',
      version: '1.90.0',
      license: 'Free',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg',
      rating: 4.7,
      tags: ['editor', 'tool', 'ide'],
      isStable: true
    }
  ]; 
  
  handleItemSelected(selectedItem: any) {
    console.log('Обраний елемент:', selectedItem);
    alert('Ви обрали: ' + selectedItem.title); 
  }

  get filteredItems() {
    return this.webItems.filter(item =>
    item.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
