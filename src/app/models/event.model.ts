export type EventCategory =
  | 'event'
  | 'workshop'
  | 'bootcamp'
  | 'pitch-day'
  | 'panel'
  | 'product-launch'
  | 'community'
  | 'announcement'
  | 'story';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  summary: string;
  date?: string;
  status: 'sample' | 'confirmed';
}
