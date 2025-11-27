import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Obra } from '../model/obra.model';
import { ObraService } from '../services/obra-service';
import { ObraCardComponent } from '../obra-card/obra-card';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, ObraCardComponent],
  templateUrl: './favoritos.html',
  styleUrls: ['./favoritos.css']
})
export class FavoritosComponent {

  favoritos: Obra[] = [];
  idUsuario!: number;

  constructor(private obraService: ObraService) {}

  ngOnInit() {
    this.idUsuario = Number(localStorage.getItem('idUsuario'));

    this.obraService.listarFavoritos(this.idUsuario).subscribe({
      next: (data) => this.favoritos = data,
      error: (err) => console.error("Erro ao carregar favoritos", err)
    });
  }
}
