
import data from '@/app/lib/placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Standardized source of truth for all placeholder images in the app
export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
