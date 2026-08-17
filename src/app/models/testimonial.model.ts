export type TestimonialTag = 'home' | 'partner' | 'ecosystem' | 'general';

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role?: string;
  tags: TestimonialTag[];
}
