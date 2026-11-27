import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  imports: [RouterLink, AsyncPipe],
  selector: 'app-materiales',
  styleUrl: './materiales.component.css',
  templateUrl: './materiales.component.html',
})
export class MaterialesComponent {
  private route = inject(ActivatedRoute);

  readonly orden$ = this.route.queryParamMap.pipe(map((params) => params.get('orden') ?? 'asc'));
  readonly tipo$ = this.route.queryParamMap.pipe(map((params) => params.get('tipo') ?? 'todos'));
}
