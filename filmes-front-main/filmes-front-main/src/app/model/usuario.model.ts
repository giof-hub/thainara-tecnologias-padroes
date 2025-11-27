export interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha?: string; // opcional para evitar expor no frontend
}
