export interface GalleryCategory {
  id: string;
  label: string;
  description: string;
  /** Real media count. 0 until real photography/video is supplied. */
  itemCount: number;
}
