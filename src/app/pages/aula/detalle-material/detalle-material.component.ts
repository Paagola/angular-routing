import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  imports: [RouterLink, AsyncPipe],
  selector: 'app-detalle-material',
  styleUrl: './detalle-material.component.css',
  templateUrl: './detalle-material.component.html',
})
export class DetalleMaterialComponent {
  private route = inject(ActivatedRoute);

  // se lee una sola vez, cuando se crea el componente
  readonly idSnapshot = this.route.snapshot.paramMap.get('id');

  // se actualiza cada vez que cambia el :id de la URL
  readonly id$ = this.route.paramMap.pipe(map((params) => params.get('id')));

  // el origen va por query param (?origen=destacados), no forma parte de la ruta
  readonly origen$ = this.route.queryParamMap.pipe(
    map((params) => params.get('origen') ?? 'lista de materiales'),
  );
}
