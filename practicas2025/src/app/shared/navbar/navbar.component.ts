import { Component, OnInit, HostListener } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { CarritoService } from '../../servicio/carrito.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../servicio/auth.service';
import { ProductService } from '../../servicio/product.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  cantidadProductos: number = 0;
  isLogged: boolean = false;
  rolUsuario: string | null = null;

  megaMenuVisible: boolean = false;

  productos: any[] = [];
  pflorales: any[] = [];
  pfrutales: any[] = [];
  pamaderados: any[] = [];
  porientales: any[] = [];
  pfrescos: any[] = [];

  genmujer: any[] = [];
  genhombre: any[] = [];
  genunisex: any[] = [];

  pprecioBajo: any[] = [];
  pprecioMedio: any[] = [];
  pprecioAlto: any[] = [];

  constructor(
    private carritoService: CarritoService,
    private authService: AuthService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    // Login
    this.isLogged = this.authService.isLoggedIn();
    const usuario = this.authService.getUsuario();
    this.rolUsuario = usuario?.rol ?? null;

    this.authService.loginEvent.subscribe(() => {
      this.isLogged = this.authService.isLoggedIn();
      const user = this.authService.getUsuario();
      this.rolUsuario = user?.rol ?? null;
    });

    // Carrito
    this.carritoService.carrito$.subscribe({
      next: (productos) => this.cantidadProductos = productos.reduce((t, i) => t + i.cantidad, 0),
      error: () => this.cantidadProductos = 0
    });

    // Productos
    this.productService.obtenerProductos().subscribe(res => {
      this.productos = res;
      this.filtrarProductos();
    });
  }

  filtrarProductos() {
    this.pflorales = this.productos.filter(p => p.familia === 'Floral');
    this.pfrutales = this.productos.filter(p => p.familia === 'Frutal');
    this.pamaderados = this.productos.filter(p => p.familia === 'Amaderada');
    this.porientales = this.productos.filter(p => p.familia === 'Oriental');
    this.pfrescos = this.productos.filter(p => p.familia === 'Fresco');

    this.genmujer = this.productos.filter(p => p.genero === 'Mujer');
    this.genhombre = this.productos.filter(p => p.genero === 'Hombre');
    this.genunisex = this.productos.filter(p => p.genero === 'Unisex');

    this.pprecioBajo = this.productos.filter(p => p.precio < 20000);
    this.pprecioMedio = this.productos.filter(p => p.precio >= 20000 && p.precio <= 40000);
    this.pprecioAlto = this.productos.filter(p => p.precio > 40000);
  }

  toggleMegaMenu(event: Event) {
    event.stopPropagation();
    this.megaMenuVisible = !this.megaMenuVisible;
  }

  @HostListener('document:click')
  clickAfuera() {
    this.megaMenuVisible = false;
  }

  logout() {
    this.authService.logout();
    this.isLogged = false;
    this.rolUsuario = null;
    window.location.reload();
  }
}
