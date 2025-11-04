import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'stock-add-reactive',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './stockAddReactive.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAddReactive {
  @Output() OnNewStock = new EventEmitter<Stock>();

  stockAddTitle = 'Agregar stock (Reactivo)';

  stockForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.stockForm = this.fb.group({
      name: ['Gafete', [Validators.required, Validators.minLength(2)]],
      cuantity: [10, [Validators.required, Validators.min(1)]],
    });
  }

  addStock() {
    if (this.stockForm.invalid) return;

    const newStock: Stock = {
      id: Math.floor(Math.random() * 100),
      ...this.stockForm.value
    };

    this.OnNewStock.emit(newStock);
    this.stockForm.reset({ name: '', cuantity: 0 });
  }
}