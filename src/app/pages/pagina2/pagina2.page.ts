import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { PokemonResponse, PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-pagina2',
  templateUrl: './pagina2.page.html',
  styleUrls: ['./pagina2.page.scss'],
  standalone: false,
})
export class Pagina2Page implements OnInit {
  pokemon: PokemonResponse | null = null;
  pesoKG: number | null = null;
  loading = false;
  errorMessage: string | null = null;

  private readonly pokemonService = inject(PokemonService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.buscarPokemonAleatorio();
  }

  buscarPokemonAleatorio(): void {
    this.loading = true;
    this.errorMessage = null;
    this.pokemon = null;
    this.pesoKG = null;

    // Sorteia um número inteiro entre 1 e 100 conforme a revisão da AV2
    const idAleatorio = Math.floor(Math.random() * 100) + 1;

    this.pokemonService.getPokemon(idAleatorio).subscribe({
      next: (data) => {
        this.pokemon = data;
        // O peso vem em hectogramas na PokéAPI; dividimos por 10 para obter em kg
        this.pesoKG = Number((data.weight / 10).toFixed(1));
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Não foi possível buscar outro Pokémon. Tente novamente.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}