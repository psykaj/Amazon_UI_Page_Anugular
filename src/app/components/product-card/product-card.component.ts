import { Component, input } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  protected readonly Math = Math;
  title = input.required<string>();
  price = input.required<number>();
  originalPrice = input<number | null>(null);
  imageUrl = input<string>('https://via.placeholder.com/200x200?text=Product');
  rating = input<number>(4.5);
  reviewCount = input<number>(0);
}
