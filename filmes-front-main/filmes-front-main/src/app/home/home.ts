import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ObraService } from '../services/obra-service';
import { Obra } from '../model/obra.model';
import { RouterModule } from '@angular/router';
import { ObraCardComponent } from '../obra-card/obra-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ObraCardComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  obras: Obra[] = [];

  constructor(private obraService: ObraService) {}

  ngOnInit() {
    this.obraService.listar().subscribe({
      next: (data) => this.obras = data,
      error: (err) => console.error('Erro ao carregar obras', err)
    });
  }
}
