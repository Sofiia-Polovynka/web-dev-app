import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router'; 
import { DataService } from '../../shared/services/data'; 
import { WebItem } from '../../shared/models/web-item.model';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-details.html',
  styleUrl: './item-details.css'
})
export class ItemDetails implements OnInit {
  item: WebItem | undefined; 
  isLoading: boolean = true; 

  constructor(
    private route: ActivatedRoute, 
    private dataService: DataService 
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id')); 
    if (id) {
      this.dataService.getItemById(id).subscribe(data => {
        this.item = data; 
        this.isLoading = false; 
      });
    } else {
      this.isLoading = false; 
    }
  }
}