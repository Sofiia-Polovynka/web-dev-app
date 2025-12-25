import { Routes } from '@angular/router';
import { ItemsList } from './components/items-list/item-list';
import { ItemDetails } from './components/item-details/item-details';

export const routes: Routes = [
  { path: '', redirectTo: 'items', pathMatch: 'full' }, 
  { path: 'items', component: ItemsList },              
  { path: 'items/:id', component: ItemDetails }        
];