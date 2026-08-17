import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  EXPANSION_MODELS,
  EXPANSION_VISION_QUOTE,
  MINIMUM_REQUIREMENT,
  WHY_PARTNER,
} from '../../data/partner.data';
import { TESTIMONIALS } from '../../data/testimonials.data';

@Component({
  selector: 'app-partner',
  imports: [RouterLink],
  templateUrl: './partner.html',
  styleUrl: './partner.css',
})
export class Partner {
  protected readonly models = EXPANSION_MODELS;
  protected readonly whyPartner = WHY_PARTNER;
  protected readonly visionQuote = EXPANSION_VISION_QUOTE;
  protected readonly minimumRequirement = MINIMUM_REQUIREMENT;
  protected readonly trustTestimonials = TESTIMONIALS.filter((t) => t.tags.includes('partner'));
}
