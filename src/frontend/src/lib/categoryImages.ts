export const CATEGORY_IMAGES: Record<string, string> = {
  Smartwatches:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
  Earbuds:
    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
  Accessories:
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80",
  "Smart Home":
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
  Gadgets:
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80",
};

export const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400&q=80";

export function getProductImage(imageUrl: string, category: string): string {
  if (imageUrl && imageUrl.trim() !== "") return imageUrl;
  return CATEGORY_IMAGES[category] ?? DEFAULT_IMAGE;
}

export const CATEGORIES = [
  "All",
  "Smartwatches",
  "Earbuds",
  "Accessories",
  "Smart Home",
  "Gadgets",
];
