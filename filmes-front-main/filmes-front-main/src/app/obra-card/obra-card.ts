import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Obra } from '../model/obra.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-obra-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './obra-card.html',
  styleUrls: ['./obra-card.css']
})
export class ObraCardComponent {
  @Input() obra!: Obra;
}
