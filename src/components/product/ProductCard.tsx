import Link from "next/link";
import { WishlistButton } from "./WishlistButton";
import { ProductQuickAdd } from "./ProductQuickAdd";
import { ProductCardImage } from "./ProductCardImage";
import { Card3DTilt } from "@/components/ui/aceternity/Card3DTilt";
import { Star } from "lucide-react";

export function ProductCard({ product }: { product: any }) {
  const isNew = product.isNewArrival;
  const price = product.discountPrice || product.price;

  const currentStock = Number(product.inventory?.currentStock ?? 10);
  const lowStockThreshold = Number(product.inventory?.lowStockThreshold ?? 5);
  const isOutOfStock = currentStock === 0;
  const isLowStock = currentStock > 0 && currentStock <= lowStockThreshold;
  const rating = Number(product.averageRating || product.rating || 0);

  const primaryImage = product.images && product.images.length > 0 
    ? (product.images.find((img: any) => img.isPrimary)?.url || product.images[0].url)
    : product.imageUrl || "/products/bouquet_pink_rose_wrap.jpg";
    
  const hoverImage = product.images && product.images.length > 1
    ? product.images[1].url
    : undefined;

  const isChocolate = product.categorySlug?.toLowerCase() === "chocolates";
  const isJewellery = product.categorySlug?.toLowerCase() === "jewellery";
  const disableHoverSwap = isChocolate || isJewellery;

  const isMenGift = product.gender === "men" || product.name?.toLowerCase().includes("(men)") || product.name?.toLowerCase().includes("men's");
  const isWomenGift = product.gender === "women" || (isJewellery && !isMenGift);

  let subtitleDisplay = product.categorySlug ? product.categorySlug.replace(/-/g, ' ') : 'Handcrafted';
  if (isJewellery) {
    if (isMenGift) subtitleDisplay = "Jewellery • For Him 👨";
    else if (isWomenGift) subtitleDisplay = "Jewellery • For Her 👩";
  }

  return (
    <Card3DTilt containerClassName="w-full">
      <div className={`group luxe-card flex flex-col cursor-pointer relative p-3 rounded-[28px] border transition-all duration-300 h-full ${
        isOutOfStock ? "border-[#EDE3D5] opacity-90" : "border-[#EDE3D5]/80 hover:border-[#C9A45C]/50"
      }`}>
      <Link href={`/product/${product.slug}`} className="absolute inset-0 z-10" aria-label={`View ${product.name}`}>
        <span className="sr-only">View {product.name}</span>
      </Link>
      
      {/* Image Container with Editorial Aspect Ratio */}
      <div className={`relative w-full aspect-[4/5] rounded-[22px] overflow-hidden mb-3 bg-[#FAF7F2] border border-[#EDE3D5]/70 shadow-2xs transition-all duration-500 ${
        isOutOfStock ? "grayscale-[0.25]" : "group-hover:border-[#C9A45C]/30"
      }`}>
        <ProductCardImage
          primarySrc={primaryImage}
          hoverSrc={hoverImage}
          alt={product.name}
          disableHover={disableHoverSwap || isOutOfStock}
          fallbackSrc={
            isChocolate 
              ? "/products/chocolates/cadbury-celebrations.jpg" 
              : isJewellery 
                ? "/products/jewellery/pearl-daisy-earrings.jpg" 
                : "/products/bouquet_pink_rose_wrap.jpg"
          }
        />

        {/* Refined Luxury Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-20">
          {isOutOfStock ? (
            <span className="text-[9px] tracking-widest font-extrabold px-2.5 py-1 rounded-full uppercase bg-[#292825]/85 text-[#FAF7F2] backdrop-blur-md shadow-2xs border border-white/20">
              Archived
            </span>
          ) : (
            <>
              {isNew && (
                <span className="text-[9px] tracking-widest font-bold px-2.5 py-1 rounded-full uppercase bg-[#24483B] text-[#EDE3D5] border border-[#C9A45C]/40 shadow-xs backdrop-blur-md flex items-center gap-1">
                  <span className="text-[#C9A45C] text-[10px]">✦</span>
                  <span>New</span>
                </span>
              )}
              {product.discountPrice && (
                <span className="text-[9px] tracking-widest font-bold px-2.5 py-1 rounded-full uppercase bg-[#FAF7F2]/95 text-[#24483B] border border-[#EDE3D5] shadow-xs backdrop-blur-md">
                  Curated Offer
                </span>
              )}
            </>
          )}
        </div>

        {/* Quick Actions (Jewel Wishlist Pill) */}
        <div className="absolute top-2.5 right-2.5 z-20 md:opacity-0 md:group-hover:opacity-100 opacity-90 transition-all duration-300 transform md:group-hover:scale-100 md:scale-90">
          <WishlistButton 
            productId={product.id} 
            className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#24483B] hover:text-[#C9A45C] hover:bg-white hover:border-[#C9A45C]/50 transition-all duration-200 shadow-2xs border border-[#EDE3D5]" 
          />
        </div>

        {/* Quick Add To Bag overlay on hover (desktop luxury slide) */}
        <div className="absolute bottom-2.5 inset-x-2.5 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 hidden sm:block">
          <ProductQuickAdd product={product} disabled={isOutOfStock} variant="full" />
        </div>
      </div>

      {/* Product Info with Editorial Typography */}
      <div className="px-1.5 pb-1 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-[15px] sm:text-[16px] leading-snug font-bold text-[#24483B] mb-1 line-clamp-1 group-hover:text-[#C9A45C] transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center justify-between gap-1 mb-2">
            <p className="text-[11px] text-[#706E6B] uppercase tracking-wider font-semibold line-clamp-1">
              {subtitleDisplay}
            </p>
            {rating > 0 && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#24483B] bg-[#FAF7F2] px-2 py-0.5 rounded-full border border-[#EDE3D5] shrink-0">
                <Star className="w-2.5 h-2.5 fill-[#C9A45C] text-[#C9A45C]" />
                <span>{rating.toFixed(1)}</span>
              </span>
            )}
          </div>
        </div>
        
        <div>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#EDE3D5]/60">
            <div className="flex items-baseline gap-2">
              <p className="font-serif font-bold text-base sm:text-lg text-[#24483B]">
                ₹{Number(price).toLocaleString("en-IN")}
              </p>
              {product.discountPrice && (
                <span className="text-xs text-[#706E6B]/70 line-through font-sans">
                  ₹{product.price}
                </span>
              )}
            </div>

            {/* Quick Add mobile button */}
            <div className="sm:hidden z-20 relative">
              <ProductQuickAdd product={product} disabled={isOutOfStock} variant="compact" />
            </div>
          </div>

          {/* Stock Warning Notice */}
          {isLowStock && !isOutOfStock && (
            <p className="text-[10px] font-bold text-[#C9A45C] mt-1.5 flex items-center gap-1">
              <span>✦</span>
              <span>Limited Batch • Only {currentStock} crafted</span>
            </p>
          )}
        </div>
      </div>
    </div>
  </Card3DTilt>
  );
}
