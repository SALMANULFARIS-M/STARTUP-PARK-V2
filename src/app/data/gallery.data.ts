import { GalleryCategory } from '../models/gallery.model';

/**
 * No real photography/video was supplied. Categories and descriptions
 * are structural only — `itemCount` stays 0 until real media is added.
 * Do not invent captions or images.
 */
export const GALLERY_CATEGORIES: GalleryCategory[] = [
  { id: 'the-park', label: 'The Park', description: 'The building and campus itself.', itemCount: 0 },
  { id: 'events', label: 'Events', description: 'Moments from workshops, pitch days and gatherings.', itemCount: 0 },
  { id: 'founders', label: 'Founders', description: 'The people building inside Startup Park.', itemCount: 0 },
  { id: 'community', label: 'Community', description: 'Everyday community and connection across the park.', itemCount: 0 },
  { id: 'programs', label: 'Programs', description: 'Moments from the founder journey and programming.', itemCount: 0 },
  { id: 'workspaces', label: 'Workspaces', description: 'The desks, cabins and rooms founders work from.', itemCount: 0 },
  { id: 'moments', label: 'Moments', description: 'Candid moments that capture the energy of the park.', itemCount: 0 },
];
