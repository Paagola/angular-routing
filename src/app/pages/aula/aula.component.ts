import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-aula',
  styleUrl: './aula.component.css',
  templateUrl: './aula.component.html',
})
export class AulaComponent {}
