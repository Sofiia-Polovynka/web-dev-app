import { Component } from '@angular/core';
import { ItemsList } from './components/items-list/item-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ItemsList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  appTitle = 'Modern Web Development Tools';}