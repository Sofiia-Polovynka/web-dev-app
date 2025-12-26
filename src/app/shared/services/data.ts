import { Injectable } from '@angular/core';
import { WebItem } from '../../shared/models/web-item.model'; 
import { BehaviorSubject, Observable, of } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private originalItems: WebItem[] = [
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

  private itemsSubject = new BehaviorSubject<WebItem[]>(this.originalItems);
  
  items$ = this.itemsSubject.asObservable();

  constructor() { }

  getItems(): Observable<WebItem[]> {
    return this.items$; 
  }

  searchItems(query: string): void {
    const text = query.toLowerCase().trim();

    if (!text) {
      this.itemsSubject.next(this.originalItems);
      return;
    }

    const filtered = this.originalItems.filter(item =>
      item.title.toLowerCase().includes(text) ||
      item.developer.toLowerCase().includes(text)
    ); 
    this.itemsSubject.next(filtered);
  }

  getItemById(id: number): Observable<WebItem | undefined> {
    const item = this.originalItems.find(i => i.id === id);
    return of(item);
  }

  addItem(newItem: WebItem): void {
    const nextId = this.originalItems.length > 0 
      ? Math.max(...this.originalItems.map(i => i.id)) + 1 
      : 1;

    const itemWithId = { ...newItem, id: nextId };

    this.originalItems.push(itemWithId);

    this.itemsSubject.next([...this.originalItems]);
  }
}