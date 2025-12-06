
import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common'; 
import { RouterModule } from '@angular/router';
import { Producto } from '../../model.ts/producto.model';
import { CarritoService } from '../../servicio/carrito.service';
import { FavoritosService } from '../../servicio/favoritos.service';
import { FormsModule, NgModel } from '@angular/forms';
import { ProductService } from '../../servicio/product.service';


@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit{
  // Lista de productos obtenidos desde el backend.
  productos: Producto[] = [];

  // Estado para mostrar un spinner o mensaje de carga.
  cargando = true;

  // Texto para mostrar un error en la interfaz si algo falla.
  error = '';

  constructor(
    // Servicio encargado de obtener productos desde el backend.
    private productService: ProductService,

    // Servicio responsable de agregar productos al carrito y manejar su estado.
    private carritoService: CarritoService,

    // Servicio encargado de gestionar los productos favoritos del usuario.
    private favoritoService: FavoritosService
  ) {}

  // Método del ciclo de vida, se ejecuta al inicializar el componente.
  ngOnInit(): void {
    this.cargarProductos(); // Carga inicial de productos.
  }

  // Solicita al backend la lista completa de productos.
  cargarProductos(): void {
    this.productService.obtenerProductos().subscribe({

      // Si la petición es exitosa:
      next: (res: any) => {
        this.productos = res;    // Se asigna la lista recibida.
        this.cargando = false;   // Finaliza el estado de carga.
      },

      // Si ocurre un error:
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.error = 'No se pudieron cargar los productos.'; // Mensaje visible al usuario.
        this.cargando = false;
      }
    });
  }

  // Agrega un producto al carrito llamando al servicio correspondiente.
  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: () => console.log('Producto agregado'),
      error: err => console.error(err)
    });
  }

  // Agrega un producto a la lista de favoritos del usuario.
  agregarAFavoritos(producto: Producto): void {
    this.favoritoService.agregarFavorito(producto).subscribe({
      next: () => console.log('Agregado a Favoritos'),
      error: (err) => console.error(err)
    });
  }
}


  /*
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
    marca:'Giorgio Armani'

  },
  {
    id: 2,
    nombre: 'CAROLINA HERRERA BAD BOY EDP 150ML E.L.',
    descripcion: 'Bad Boy Le Parfum es una versión más intensa y atrevida del original. Se destaca por su nota inicial de cáñamo, que le da un toque verde y rebelde, seguida de pimienta, cuero y vetiver. Es oscuro, masculino y muy duradero.',
    precio: 195.000,
    imagen: 'https://www.parfumerie.com.ar/pub/media/catalog/product/1/3/135867-a-bad-boy-edt-150ml-edicion-limitada_1_1.jpg',
    disponibilidad: true,
    categoria:'EDP',
    marca:'Carolina Herrera'
  },
  {
    id: 3,
    nombre: 'DIOR SAUVAGE EDP 100ML',
    descripcion: 'Dior Sauvage EDP es una excelente opción si buscas  la frescura vibrante de Sauvage pero con un enfoque más cálido, sofisticado y duradero. Es versátil, seductor y funciona en diversas ocasiones.',
    precio:230.000,
    imagen: 'https://www.parfumerie.com.ar/pub/media/catalog/product/1/2/121880a.jpg',
    disponibilidad: true,
    categoria:'EDP',
    marca:'Dior'
  },
  {
    id: 4,
    nombre: 'Givenchy Irresistible EDP 35ML',
    descripcion: 'Givenchy Irresistible EDP es una fragancia femenina fresca y dulce, con un núcleo floral y una base limpia y cálida. Es muy versatil, perfecta para días cálidos o entorno donde se desea un aroma poco agresivo ',
    precio: 150.000,
    imagen: 'https://d3cdlnm7te7ky2.cloudfront.net/media/catalog/product/1/3/131415-irresistible_edp_80ml.jpg',
    disponibilidad: true,
    categoria:'EDP',
    marca:'Givenchy'
  },
  {
    id: 5,
    nombre: 'Jean Paul Gaultier Le Male Elixir 125ML',
    descripcion: 'Le Male Elixir es una fragancia poderosa y emocionante: muy dulce, muy masculina y con excelente rendimiento. Si valorás aromas ricos y envolventes, que llamen la atención, definitivamente vale la pena probarla.',
    precio: 189.000,
    imagen: 'https://juleriaque.vtexassets.com/arquivos/ids/226778-800-800?v=638459427000300000&width=800&height=800&aspect=true',
    disponibilidad: true,
    categoria:'Elixir',
    marca:'Jean Paul Gaultier'
  },
  {
    id: 6,
    nombre: 'Moschino Toy 2 EDP 100ML',
    descripcion: 'Moschino Toy 2 EDP es una fragancia juguetona, luminosa y femenina, perfecta para quienes disfrutan de aromas frescos y relajados. La composicion de este aroma transmite una sensación de pulcritud y alegría.',
    precio: 145.00,
    imagen: 'https://rougeb2car.vtexassets.com/arquivos/ids/237948-1200-auto?v=638862893521600000&width=1200&height=auto&aspect=true',
    disponibilidad: true,
    categoria:'EDP',
    marca:'Moschino'

  }
];




 // Constructor donde inyectamos los servicios
constructor(private carritoService: CarritoService,private favoritoService: FavoritosService) {}


// Método para agregar un producto al carrito
agregar(producto: Producto) {
  // Llama al método del servicio para agregar el producto al carrito
  this.carritoService.agregarAlCarrito(producto);

  // Muestra un mensaje de confirmación al usuario
  alert('Producto agregado al carrito');
}
//Metodo para agregar un prod a favoritos
agregarAFavoritos(producto: Producto) {
    // Llama al método del servicio para agregar el producto favoritos
  this.favoritoService.agregarAfavoritos(producto);
    // Muestra un mensaje de confirmación al usuario

  alert('Producto agregado a favoritos');
}






searchTeam: string='';

selectedCategory: string='';
selectedBrand: string='';
minprecio:number|null=null
maxprecio:number|null=null

get categories():string[]{
  return [...new Set(this.Productos.map(p=>p.categoria))]
}

get marca():string[]{
  return[...new Set(this.Productos.map(p=>p.marca))]
}
onSearch(event:Event):void{
  event.preventDefault();
}
resetFilters():void{
  this.searchTeam='';
  this.selectedCategory='';
  this.selectedBrand='';
  this.minprecio=null;
  this.maxprecio=null;
}
get filteredProducts():Producto[]{
  return this.Productos.filter(p=>
  (this.searchTeam === '' || p.nombre.toLowerCase().includes(this.searchTeam.toLowerCase()))&&
  (this.selectedCategory ==='' || p.categoria === this.selectedCategory)&&
  (this.selectedBrand === '' || p.marca === this.selectedBrand)&&
  (this.minprecio === null || p.precio>=this.minprecio)&&
  (this.maxprecio === null || p.precio <= this.maxprecio)
  )


}




}
*/
/*

export class ProductosComponent implements OnInit {

  // Lista de productos obtenidos desde el backend.
  productos: Producto[] = [];

  // Estado para mostrar un spinner o mensaje de carga.
  cargando = true;

  // Texto para mostrar un error en la interfaz si algo falla.
  error = '';

  constructor(
    // Servicio encargado de obtener productos desde el backend.
    private productService: ProductService,

    // Servicio responsable de agregar productos al carrito y manejar su estado.
    private carritoService: CarritoService,

    // Servicio encargado de gestionar los productos favoritos del usuario.
    private favoritoService: FavoritoService
  ) {}

  // Método del ciclo de vida, se ejecuta al inicializar el componente.
  ngOnInit(): void {
    this.cargarProductos(); // Carga inicial de productos.
  }

  // Solicita al backend la lista completa de productos.
  cargarProductos(): void {
    this.productService.obtenerProductos().subscribe({

      // Si la petición es exitosa:
      next: (res: any) => {
        this.productos = res;    // Se asigna la lista recibida.
        this.cargando = false;   // Finaliza el estado de carga.
      },

      // Si ocurre un error:
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.error = 'No se pudieron cargar los productos.'; // Mensaje visible al usuario.
        this.cargando = false;
      }
    });
  }

  // Agrega un producto al carrito llamando al servicio correspondiente.
  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: () => console.log('Producto agregado'),
      error: err => console.error(err)
    });
  }

  // Agrega un producto a la lista de favoritos del usuario.
  agregarAFavoritos(producto: Producto): void {
    this.favoritoService.agregarFavorito(producto).subscribe({
      next: () => console.log('Agregado'),
      error: (err) => console.error(err)
    });
  }
}

*/