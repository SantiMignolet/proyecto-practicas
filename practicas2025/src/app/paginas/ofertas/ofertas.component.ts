import { Component } from '@angular/core';
import { Ofertas } from '../../model.ts/ofertas.model';
import { FavoritosService } from '../../servicio/favoritos.service';
import { CarritoService } from '../../servicio/carrito.service';
import { CommonModule, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { ProductosComponent } from '../productos/productos.component';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../model.ts/producto.model';

@Component({
  selector: 'app-ofertas',
  imports: [RouterModule, CommonModule,FormsModule],
  templateUrl: './ofertas.component.html',
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
//Arreglo de objetos basado en el modelo
Productos: Producto[] = [
  {
    id: 1,
    nombre: 'ARMANI Stronger With You Intensely EDP 50 ml',
    descripcion: 'Stronger With You es una fragancia reconfortante y moderna, con un perfil dulce‑especiado que proyecta calidez y sensualidad sin caer en lo excesivo. Es una opción sólida para el invierno.',
    precio: 200.000,
    imagen: 'https://static.sweetcare.com/img/prd/488/v-638591369122364020/giorgio-armani-009627gi_01.webp',
    disponibilidad: true,
    categoria:'EDP',
    marca:'Giorgio Armani',
    stock:1

  },
 

];


 // Constructor donde inyectamos los servicios
constructor(private carritoService: CarritoService,private favoritoService: FavoritosService) {}


// Método para agregar un producto al carrito
agregar(producto: Producto) {
  this.carritoService.agregarAlCarrito(producto);
  alert('Producto agregado al carrito');
}
//Metodo para agregar un prod a favoritos
agregarAFavoritos(producto: Producto) {
  this.favoritoService.agregarFavorito(producto);
  alert('Producto agregado a favoritos');
}

}