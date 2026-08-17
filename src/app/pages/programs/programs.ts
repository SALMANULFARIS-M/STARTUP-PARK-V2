import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROGRAM_STAGES } from '../../data/programs.data';

@Component({
  selector: 'app-programs',
  imports: [RouterLink],
  templateUrl: './programs.html',
  styleUrl: './programs.css',
})
export class Programs {
  protected readonly stages = PROGRAM_STAGES;
}
