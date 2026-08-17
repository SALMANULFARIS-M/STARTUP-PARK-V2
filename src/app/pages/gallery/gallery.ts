import { Component } from '@angular/core';
import { GALLERY_CATEGORIES } from '../../data/gallery.data';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  protected readonly categories = GALLERY_CATEGORIES;
}
