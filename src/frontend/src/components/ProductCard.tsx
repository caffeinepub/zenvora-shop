import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Tag } from "lucide-react";
import type { Product } from "../backend.d";
import { getProductImage } from "../lib/categoryImages";

interface ProductCardProps {
  product: Product;
  index: number;
  showDealBadge?: boolean;
}

export default function ProductCard({
  product,
  index,
  showDealBadge = false,
}: ProductCardProps) {
  const imageUrl = getProductImage(product.imageUrl, product.category);
  const hasDiscount = product.isDeal && Number(product.discountPercent) > 0;
  const discountedPrice = hasDiscount
    ? product.price * (1 - Number(product.discountPercent) / 100)
    : product.price;

  return (
    <div
      data-ocid={`product.item.${index}`}
      className="group flex flex-col bg-card border border-border rounded-sm card-hover overflow-hidden"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          <Badge className="bg-secondary/80 text-secondary-foreground text-xs font-medium border border-border backdrop-blur-sm">
            {product.category}
          </Badge>
          {(showDealBadge || product.isDeal) && (
            <Badge className="bg-primary/90 text-primary-foreground text-xs font-bold">
              <Tag className="w-3 h-3 mr-1" />
              {hasDiscount ? `${Number(product.discountPercent)}% OFF` : "DEAL"}
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <h3 className="font-display font-bold text-base leading-tight line-clamp-2 text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-2 mt-auto">
          {hasDiscount ? (
            <>
              <span className="font-display font-black text-lg text-primary">
                ${discountedPrice.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="font-display font-black text-lg text-primary">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>

        <a
          href={product.affiliateLink || "#"}
          target="_blank"
          rel="noopener noreferrer sponsored"
          data-ocid={`product.buy_button.${index}`}
        >
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-orange-sm transition-all font-semibold text-sm gap-2">
            Buy Now
            <ExternalLink className="w-3.5 h-3.5" />
          </Button>
        </a>
      </div>
    </div>
  );
}
