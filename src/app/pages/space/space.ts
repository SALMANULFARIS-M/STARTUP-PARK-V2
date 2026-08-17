import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FACILITIES, SPACE_CLUSTERS } from '../../data/space.data';

@Component({
  selector: 'app-space',
  imports: [RouterLink],
  templateUrl: './space.html',
  styleUrl: './space.css',
})
export class Space {
  protected readonly clusters = SPACE_CLUSTERS.map((cluster) => ({
    ...cluster,
    facilities: FACILITIES.filter((f) => f.cluster === cluster.id),
  }));
}
