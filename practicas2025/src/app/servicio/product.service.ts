import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost/api_proyecto/public/products';

  constructor(private http: HttpClient) {}

  // Obtener todos los productos
  obtenerProductos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Crear producto
  crearProducto(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData, { headers: this.getAuthHeaders(false) });
  }

  // Actualizar producto
  actualizarProducto(id: number, formData: FormData): Observable<any> {
    formData.append('_method', 'PUT');
    return this.http.post(`${this.apiUrl}/${id}`, formData, { headers: this.getAuthHeaders(false) });
  }

  // Eliminar producto
  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

  // Headers con token
  private getAuthHeaders(json: boolean = true): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    const headers: any = { Authorization: `Bearer ${token}` };
    if (json) headers['Content-Type'] = 'application/json';
    return new HttpHeaders(headers);
  }
}
