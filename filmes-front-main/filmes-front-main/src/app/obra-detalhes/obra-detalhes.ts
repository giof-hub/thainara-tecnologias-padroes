import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ObraService } from '../services/obra-service';
import { Obra } from '../model/obra.model';
import { AvaliacaoService } from '../services/avaliacao-service';
import { Avaliacao } from '../model/avaliacao.model';
import { AvaliacaoFormComponent } from '../avaliacao-form/avaliacao-form';

@Component({
  selector: 'app-obra-detalhes',
  standalone: true,
  imports: [CommonModule, AvaliacaoFormComponent],
  templateUrl: './obra-detalhes.html',
  styleUrls: ['./obra-detalhes.css']
})
export class ObraDetalhesComponent {

  obra!: Obra;
  avaliacoes: Avaliacao[] = [];

  constructor(
    private route: ActivatedRoute,
    private obraService: ObraService,
    private avaliacaoService: AvaliacaoService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.obraService.buscarPorId(id).subscribe({
      next: (data) => this.obra = data
    });

    this.avaliacaoService.listarPorObra(id).subscribe({
      next: (data) => this.avaliacoes = data
    });
  }
}
