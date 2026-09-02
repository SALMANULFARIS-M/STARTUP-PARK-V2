import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AMBITION_STATEMENT,
  EXPANSION_AMBITION,
  MISSION,
  PURPOSE,
  STORY_OPENING,
  STORY_PARAGRAPHS,
  TAGLINE,
  TAGLINE_SUPPORTING,
  VISION,
  WHY_STARTUP_PARK,
} from '../../data/about.data';
import { LEADERSHIP } from '../../data/leadership.data';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly tagline = TAGLINE;
  protected readonly taglineSupporting = TAGLINE_SUPPORTING;
  protected readonly storyOpening = STORY_OPENING;
  protected readonly storyParagraphs = STORY_PARAGRAPHS;
  protected readonly ambitionStatement = AMBITION_STATEMENT;
  protected readonly vision = VISION;
  protected readonly mission = MISSION;
  protected readonly purpose = PURPOSE;
  protected readonly whyStartupPark = WHY_STARTUP_PARK;
  protected readonly expansionAmbition = EXPANSION_AMBITION;

  protected readonly leaders = LEADERSHIP.map((leader) => ({
    ...leader,
    paragraphs: leader.message.split('\n\n'),
  }));
}
