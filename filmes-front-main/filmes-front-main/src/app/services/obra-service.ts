import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Obra } from '../model/obra.model';

@Injectable({
  providedIn: 'root'
})
export class ObraService {

  private apiUrl = 'http://localhost:8080/obras';

  constructor(private http: HttpClient) {}

  // 🔹 Lista todas as obras
  listar(): Observable<Obra[]> {
    return this.http.get<Obra[]>(this.apiUrl);
  }

  // 🔹 Compatível com componentes antigos
  getObras(): Observable<Obra[]> {
    return this.listar();
  }

  // 🔹 Buscar obra pelo ID
  buscarPorId(id: number): Observable<Obra> {
    return this.http.get<Obra>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Salvar obra
  salvar(obra: Obra): Observable<Obra> {
    return this.http.post<Obra>(this.apiUrl, obra);
  }

  // ======================
  // FAVORITOS
  // ======================

  listarFavoritos(idUsuario: number): Observable<Obra[]> {
    return this.http.get<Obra[]>(`${this.apiUrl}/favoritos/${idUsuario}`);
  }

  adicionarFavorito(idUsuario: number, idObra: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/favoritos`, { idUsuario, idObra });
  }

  removerFavorito(idUsuario: number, idObra: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/favoritos/${idUsuario}/${idObra}`);
  }
}
