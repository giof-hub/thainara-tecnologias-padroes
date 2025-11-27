import { Genero } from './genero.model';

export interface Obra {
  id: number;
  titulo: string;
  descricao: string;
  anoLancamento: number;
  tipo: string;          // ← alterado para string (compatível com backend)
  generos: Genero[];
  imagemUrl?: string;    // ← importante, o backend manda esse campo
  notaMedia?: number;    // já está certo
}
