import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Genero } from '../model/genero.model';

@Injectable({
  providedIn: 'root'
})
export class GeneroService {

  private apiUrl = 'http://localhost:8080/generos';

  constructor(private http: HttpClient) {}

  listar(): Observable<Genero[]> {
    return this.http.get<Genero[]>(this.apiUrl);
  }
}
