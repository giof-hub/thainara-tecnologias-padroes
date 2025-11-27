import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../services/usuario-service';
import { Usuario } from '../model/usuario.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastro.html',
  styleUrls: ['./cadastro.css']
})
export class CadastroComponent {

  usuario: Usuario = {
    id: 0,
    nome: '',
    email: '',
    senha: ''
  };

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  cadastrar() {
    if (!this.usuario.nome || !this.usuario.email || !this.usuario.senha) {
      alert("Preencha todos os campos!");
      return;
    }

    this.usuarioService.cadastrar(this.usuario).subscribe({
      next: () => {
        alert("Cadastro realizado com sucesso!");
        this.router.navigate(['/login']);
      },
      error: err => {
        console.error(err);
        alert("Erro ao cadastrar usuário.");
      }
    });
  }
}
