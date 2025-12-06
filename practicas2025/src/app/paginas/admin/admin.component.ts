import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../servicio/product.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  productos: any[] = [];
  formulario!: FormGroup;
  editando = false;
  productoActual: any = null;
  imagenPrevia: string | null = null;
  archivoImagen: File | null = null;

  // ARRAYS PARA SUBMENÚ
  pflorales: any[] = [];
  pfrutales: any[] = [];
  pamaderados: any[] = [];
  porientales: any[] = [];
  pfrescos: any[] = [];

  genmujer: any[] = [];
  genhombre: any[] = [];
  genunisex: any[] = [];

  ppreciobajo: any[] = [];
  ppreciomedio: any[] = [];
  pprecioalto: any[] = [];

  constructor(private productService: ProductService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.crearFormulario();
    this.cargarProductos();
  }

  crearFormulario() {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: [0, [Validators.required, Validators.min(1)]],
      stock: [0, Validators.required],
      imagen: [''],
      familia: ['', Validators.required],
      genero: ['', Validators.required],
      rango: ['', Validators.required]
    });
  }

  cargarProductos() {
    this.productService.obtenerProductos().subscribe({
      next: (res) => {
        this.productos = res;
        this.filtrarProductos(); // FILTRA CADA PRODUCTO A SU SECCIÓN
      },
      error: (err) => console.error('Error cargando productos', err)
    });
  }

  filtrarProductos() {
    this.pflorales   = this.productos.filter(p => p.familia === 'Floral');
    this.pfrutales   = this.productos.filter(p => p.familia === 'Frutal');
    this.pamaderados = this.productos.filter(p => p.familia === 'Amaderada');
    this.porientales = this.productos.filter(p => p.familia === 'Oriental');
    this.pfrescos    = this.productos.filter(p => p.familia === 'Fresco');

    this.genmujer   = this.productos.filter(p => p.genero === 'Mujer');
    this.genhombre  = this.productos.filter(p => p.genero === 'Hombre');
    this.genunisex  = this.productos.filter(p => p.genero === 'Unisex');

    this.ppreciobajo  = this.productos.filter(p => p.rango === 'Bajo');
    this.ppreciomedio = this.productos.filter(p => p.rango === 'Medio');
    this.pprecioalto  = this.productos.filter(p => p.rango === 'Alto');
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.archivoImagen = file;

    const reader = new FileReader();
    reader.onload = () => (this.imagenPrevia = reader.result as string);
    reader.readAsDataURL(file);
  }

  guardar() {
    const formData = new FormData();
    formData.append("nombre", this.formulario.value.nombre);
    formData.append("descripcion", this.formulario.value.descripcion);
    formData.append("precio", this.formulario.value.precio);
    formData.append("stock", this.formulario.value.stock);
    formData.append("familia", this.formulario.value.familia);
    formData.append("genero", this.formulario.value.genero);
    formData.append("rango", this.formulario.value.rango);

    if (this.archivoImagen) {
      formData.append("imagen", this.archivoImagen);
    }

    if (this.editando) {
      this.productService.actualizarProducto(this.productoActual.id, formData).subscribe({
        next: () => {
          alert("Producto actualizado");
          this.reset();
          this.cargarProductos();
        },
        error: (err) => console.error("Error actualizando producto", err)
      });
    } else {
      this.productService.crearProducto(formData).subscribe({
        next: () => {
          alert("Producto creado");
          this.reset();
          this.cargarProductos();
        },
        error: () => alert("Error al crear producto")
      });
    }
  }

  editar(producto: any) {
    this.editando = true;
    this.productoActual = producto;

    this.formulario.patchValue({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      familia: producto.familia,
      genero: producto.genero,
      rango: producto.rango
    });

    this.imagenPrevia = producto.imagen
      ? `http://localhost/api_proyecto/public/uploads/${producto.imagen}`
      : null;
  }

  eliminar(id: number) {
    if (!confirm("¿Seguro de eliminar este producto?")) return;

    this.productService.eliminarProducto(id).subscribe({
      next: () => {
        alert("Producto eliminado");
        this.cargarProductos();
      },
      error: () => alert("Error eliminando producto")
    });
  }

  reset() {
    this.formulario.reset();
    this.editando = false;
    this.productoActual = null;
    this.imagenPrevia = null;
    this.archivoImagen = null;
  }
}
