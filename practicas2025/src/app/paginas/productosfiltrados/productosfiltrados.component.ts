import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../servicio/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos-filtrados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productosfiltrados.component.html',
  styleUrls: ['./productosfiltrados.component.css']
})
export class ProductosFiltradosComponent implements OnInit {
  productos: any[] = [];
  tipo: string = '';
  valor: string = '';

  constructor(private route: ActivatedRoute, private productService: ProductService) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.tipo = params['tipo'];
      this.valor = params['valor'];
      this.cargarProductos();
    });
  }

  cargarProductos() {
    this.productService.obtenerProductos().subscribe(res => {
      this.productos = res.filter(p => {
        if (this.tipo === 'familia') return p.familia.toLowerCase() === this.valor.toLowerCase();
        if (this.tipo === 'genero') return p.genero.toLowerCase() === this.valor.toLowerCase();
        if (this.tipo === 'precio') return p.rango.toLowerCase() === this.valor.toLowerCase();
        return true;
      });
    });
  }
}
