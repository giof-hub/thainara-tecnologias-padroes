import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvaliacaoService } from '../services/avaliacao-service';
import { Avaliacao } from '../model/avaliacao.model';

@Component({
  selector: 'app-minhas-avaliacoes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './minhas-avaliacoes.html',
  styleUrls: ['./minhas-avaliacoes.css']
})
export class MinhasAvaliacoesComponent {

  avaliacoes: Avaliacao[] = [];
  idUsuario!: number;

  constructor(private avaliacaoService: AvaliacaoService) {}

  ngOnInit() {
    // Aqui você pode pegar o ID do usuário do LocalStorage
    this.idUsuario = Number(localStorage.getItem('idUsuario'));

    this.avaliacaoService.listarPorUsuario(this.idUsuario).subscribe({
      next: (data) => this.avaliacoes = data,
      error: (err) => console.error("Erro ao carregar avaliações", err)
    });
  }
}
