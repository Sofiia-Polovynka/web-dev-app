import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../../shared/services/data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-form.html',
  styleUrl: './item-form.css'
})
export class ItemForm implements OnInit {
  itemForm!: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private dataService: DataService, 
    private router: Router
  ) {}

  ngOnInit(): void {
    // Ініціалізація полів, які ви бачите на скріншоті форми
    this.itemForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      logoUrl: ['', Validators.required],
      rating: [0, [Validators.required, Validators.min(0), Validators.max(5)]],
      isStable: [true]
    });
  }

  onSubmit(): void {
    if (this.itemForm.valid) {
      // Виклик методу addItem, який ми додали в DataService
      this.dataService.addItem(this.itemForm.value);
      // Після збереження повертаємося до списку
      this.router.navigate(['/items']);
    }
  }
}