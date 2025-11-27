import { Component } from '@angular/core';
import { ObraService } from '../services/obra-service';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-obra',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './obra.html',
  styleUrl: './obra.css',
})
export class Obra {

  obras: any[] = [];

  constructor(
    private obraService: ObraService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getObras();
  }

  public async getObras() {
    // método correto no service → listar()
    this.obras = await lastValueFrom(this.obraService.listar());
  }

  public editar(id: number) {
    this.router.navigate(['obra/editar', id]);
  }

  public excluir(id: number) {
    // TODO: você pode implementar exclusão quando existir no backend
    console.warn("Exclusão ainda não implementada no service");
  }

}
