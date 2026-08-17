import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ECOSYSTEM_PARTICIPANTS, EcosystemParticipant } from '../../data/ecosystem.data';

@Component({
  selector: 'app-ecosystem',
  imports: [RouterLink],
  templateUrl: './ecosystem.html',
  styleUrl: './ecosystem.css',
})
export class Ecosystem {
  private readonly groupOrder: EcosystemParticipant['group'][] = [
    'Founder-facing',
    'Capital & Growth',
    'Institutional & Government',
    'Innovation & Global',
  ];

  protected readonly groups = this.groupOrder.map((group) => ({
    group,
    slug: group.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    participants: ECOSYSTEM_PARTICIPANTS.filter((p) => p.group === group),
  }));
}
