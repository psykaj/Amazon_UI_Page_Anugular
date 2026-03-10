import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { FooterComponent } from './components/footer/footer.component';

export interface Product {
  title: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
}

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, ProductCardComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  products: Product[] = [
    {
      title: 'Wireless Bluetooth Headphones - Noise Cancelling Over Ear',
      price: 49.99,
      originalPrice: 89.99,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
      rating: 4.5,
      reviewCount: 12847
    },
    {
      title: 'Smart Watch with Fitness Tracker - Water Resistant',
      price: 79.99,
      originalPrice: 129.99,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200',
      rating: 4.3,
      reviewCount: 5621
    },
    {
      title: 'Portable Bluetooth Speaker - 20W with Deep Bass',
      price: 34.99,
      imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200',
      rating: 4.7,
      reviewCount: 8934
    },
    {
      title: 'USB-C Fast Charging Cable - 3 Pack, 6ft',
      price: 12.99,
      imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200',
      rating: 4.4,
      reviewCount: 45231
    },
    {
      title: 'Wireless Mechanical Keyboard - RGB Backlit',
      price: 89.99,
      originalPrice: 119.99,
      imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=200',
      rating: 4.6,
      reviewCount: 3201
    },
    {
      title: '4K Webcam with Microphone - For Streaming',
      price: 64.99,
      imageUrl: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=200',
      rating: 4.2,
      reviewCount: 1876
    },
    {
      title: 'Wireless Mouse - Ergonomic Design',
      price: 24.99,
      imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=200',
      rating: 4.5,
      reviewCount: 12543
    },
    {
      title: 'Laptop Stand - Aluminum, Adjustable',
      price: 39.99,
      originalPrice: 59.99,
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200',
      rating: 4.8,
      reviewCount: 2890
    }
  ];
}
