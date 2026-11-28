import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PokemonResponse {
  id: number;
  name: string;
  weight: number;
  height?: number;
  sprites: {
    front_default: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  private readonly http = inject(HttpClient);

  getPokemon(pokemonNameOrId: string | number): Observable<PokemonResponse> {
    const idOuNome = String(pokemonNameOrId).trim().toLowerCase();
    return this.http.get<PokemonResponse>(`${this.apiUrl}/${idOuNome}`);
  }
}
