import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ObraService } from '../../services/obra-service';
import { lastValueFrom } from 'rxjs';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-obra-form',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './obra-form.html',
  styleUrl: './obra-form.css',
})
export class ObraForm {

  id: any;
  obra: any;

  private activateRoute = inject(ActivatedRoute);
  private obraService = inject(ObraService);
  private router = inject(Router);

  form = new FormGroup({
    id: new FormControl<number | null>(null),
    titulo: new FormControl<string | null>(''),
    descricao: new FormControl<string | null>(''),
    anoLancamento: new FormControl<number | null>(null),
    imagemUrl: new FormControl<string | null>(''),
    tipo: new FormControl<string | null>(''),
    generos: new FormControl<number[] | null>([])  // ← agora no plural
  });

  constructor() {}

  ngOnInit() {
    this.id = this.activateRoute.snapshot.params['id'];
    if (this.id) {
      this.getById();
    }
  }

  public async getById() {
    // método correto do service
    this.obra = await lastValueFrom(this.obraService.buscarPorId(this.id));

    this.form.controls.id.setValue(this.obra.id);
    this.form.controls.titulo.setValue(this.obra.titulo);
    this.form.controls.descricao.setValue(this.obra.descricao);
    this.form.controls.anoLancamento.setValue(this.obra.anoLancamento);
    this.form.controls.imagemUrl.setValue(this.obra.imagemUrl);
    this.form.controls.tipo.setValue(this.obra.tipo);

    // backend retorna generos: [{id: ...}]
    const generosIds = this.obra.generos.map((g: any) => g.id);
    this.form.controls.generos.setValue(generosIds);
  }

  public salvar() {

    // objeto compatível com seu backend
    let obra = {
      id: this.id,
      titulo: this.form.controls.titulo.value,
      descricao: this.form.controls.descricao.value,
      anoLancamento: this.form.controls.anoLancamento.value,
      imagemUrl: this.form.controls.imagemUrl.value,
      tipo: this.form.controls.tipo.value,
      generos: (this.form.controls.generos.value || []).map(id => ({ id }))
    };

    console.log(obra);

    this.obraService.salvar(obra).subscribe({
      next: () => {
        this.router.navigate(['obras']);  // rota correta
      },
      error: (erro) => {
        console.log(erro);
      }
    });

  }

}
