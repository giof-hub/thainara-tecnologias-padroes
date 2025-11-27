import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AvaliacaoService } from '../services/avaliacao-service';


@Component({
  selector: 'app-avaliacao-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './avaliacao-form.html',
  styleUrls: ['./avaliacao-form.css']
})
export class AvaliacaoFormComponent {

  @Input() idObra!: number;

  avaliacaoService = inject(AvaliacaoService);

  nota: number = 0;
  comentario: string = '';
  mensagem: string = '';

  enviarAvaliacao() {
    if (this.nota <= 0 || this.nota > 5) {
      this.mensagem = 'A nota deve ser entre 1 e 5.';
      return;
    }

 const avaliacaoDTO: any = {
  nota: this.nota,
  comentario: this.comentario,
  idObra: this.idObra,
  idUsuario: 1
};

    this.avaliacaoService.criar(avaliacaoDTO).subscribe({
      next: () => {
        this.mensagem = 'Avaliação enviada com sucesso!';
        this.nota = 0;
        this.comentario = '';
      },
      error: () => {
        this.mensagem = 'Erro ao enviar avaliação.';
      }
    });
  }
}
