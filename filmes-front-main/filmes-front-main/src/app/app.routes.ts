import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { LoginComponent } from './login/login';
import { CadastroComponent } from './cadastro/cadastro';
import { ObraDetalhesComponent } from './obra-detalhes/obra-detalhes';
import { MinhasAvaliacoesComponent } from './minhas-avaliacoes/minhas-avaliacoes';
import { FavoritosComponent } from './favoritos/favoritos';

export const routes: Routes = [

  // Página inicial
  { path: '', component: HomeComponent },

  // Login
  { path: 'login', component: LoginComponent },

  // Cadastro
  { path: 'cadastro', component: CadastroComponent },

  // Detalhes da obra
  { path: 'obra/:id', component: ObraDetalhesComponent },

  // Minhas avaliações
  { path: 'minhas-avaliacoes', component: MinhasAvaliacoesComponent },

  // Favoritos
  { path: 'favoritos', component: FavoritosComponent },

  // Página 404 (opcional)
  { path: '**', redirectTo: '' }
];
