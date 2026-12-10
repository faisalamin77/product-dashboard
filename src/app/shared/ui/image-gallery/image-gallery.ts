import { Component, computed, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'app-image-gallery',
  imports: [],
  templateUrl: './image-gallery.html',
  styleUrl: './image-gallery.scss',
  host: {
    class: 'block min-w-0',
  },
})
export class ImageGallery {
  readonly images = input.required<readonly string[]>();
  readonly alt = input('Product image');
  readonly fallbackImage = input('');

  protected readonly galleryImages = computed(() => {
    const images = this.images().filter(Boolean);

    if (images.length) {
      return images;
    }

    const fallback = this.fallbackImage();

    return fallback ? [fallback] : [];
  });

  protected readonly selectedIndex = linkedSignal({
    source: this.galleryImages,
    computation: () => 0,
  });

  protected readonly activeImage = computed(
    () => this.galleryImages()[this.selectedIndex()] ?? null,
  );

  protected readonly hasMultipleImages = computed(() => this.galleryImages().length > 1);

  protected selectImage(index: number): void {
    if (index >= 0 && index < this.galleryImages().length) {
      this.selectedIndex.set(index);
    }
  }

  protected nextImage(): void {
    const total = this.galleryImages().length;

    if (total <= 1) return;

    this.selectedIndex.update((index) => (index + 1) % total);
  }

  protected previousImage(): void {
    const total = this.galleryImages().length;

    if (total <= 1) return;

    this.selectedIndex.update((index) => (index - 1 + total) % total);
  }
}
