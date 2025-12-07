import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../servicio/product.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class AdminComponent implements OnInit {
  formulario!: FormGroup;
  productos: any[] = [];
  editando: boolean = false;
  imagenPrevia: any = null;
  imagenArchivo: any = null;
  productoEditandoId: number | null = null;

  constructor(private fb: FormBuilder, private productService: ProductService) {}

  ngOnInit(): void {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: ['', Validators.required],
      stock: ['', Validators.required],
      familia: ['', Validators.required],
      genero: ['', Validators.required],
      rango: ['', Validators.required]
    });
    this.cargarProductos();
  }

  cargarProductos() {
    this.productService.obtenerProductos().subscribe((res: any) => {
      this.productos = res;
    });
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.imagenArchivo = event.target.files[0];
      const reader = new FileReader();
      reader.onload = () => this.imagenPrevia = reader.result;
      reader.readAsDataURL(this.imagenArchivo);
    }
  }

  guardar() {
    if (this.formulario.invalid) return;

    const formData = new FormData();
    formData.append('nombre', this.formulario.value.nombre);
    formData.append('descripcion', this.formulario.value.descripcion);
    formData.append('precio', this.formulario.value.precio);
    formData.append('stock', this.formulario.value.stock);
    formData.append('familia', this.formulario.value.familia);
    formData.append('genero', this.formulario.value.genero);
    formData.append('rango', this.formulario.value.rango);
    if (this.imagenArchivo) formData.append('imagen', this.imagenArchivo);

    if (this.editando && this.productoEditandoId !== null) {
      this.productService.actualizarProducto(this.productoEditandoId, formData).subscribe(() => {
        this.cargarProductos();
        this.reset();
      });
    } else {
      this.productService.crearProducto(formData).subscribe((res: any) => {
        this.productos.push(res);
        this.reset();
      });
    }
  }

  editar(producto: any) {
    this.editando = true;
    this.productoEditandoId = producto.id;
    this.formulario.patchValue({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      familia: producto.familia,
      genero: producto.genero,
      rango: producto.rango
    });
    this.imagenPrevia = 'http://localhost/api_proyecto/public/uploads/' + producto.imagen;
  }

  eliminar(id: number) {
    if (!confirm('¿Seguro que desea eliminar el producto?')) return;
    this.productService.eliminarProducto(id).subscribe(() => {
      this.productos = this.productos.filter(p => p.id !== id);
    });
  }

  reset() {
    this.formulario.reset();
    this.imagenPrevia = null;
    this.imagenArchivo = null;
    this.editando = false;
    this.productoEditandoId = null;
  }
}
