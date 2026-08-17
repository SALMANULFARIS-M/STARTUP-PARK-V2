import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../data/events.data';

@Component({
  selector: 'app-events',
  imports: [RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  protected readonly events = EVENTS;
}
