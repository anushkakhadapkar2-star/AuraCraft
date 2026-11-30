import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth/session";
import { db } from "@/lib/firebase/client";
import { doc, getDoc, collection, getDocs, query, where, limit } from "firebase/firestore";
import { ProductCard } from "@/components/product/ProductCard";
import { HomeHeroSlider } from "@/components/home/HomeHeroSlider";
import { InfiniteMovingCards } from "@/components/ui/aceternity/InfiniteMovingCards";
import { BackgroundGradient } from "@/components/ui/aceternity/BackgroundGradient";
import { 
  Sparkles, 
  ArrowRight, 
  Heart, 
  ShieldCheck, 
  Truck, 
  Palette, 
  Star, 
  Gift, 
  Check, 
  MessageCircle,
  Clock
} from "lucide-react";

export default async function Home() {
  const session = await auth();
  
  // 1. Fetch dynamic homepage settings
  let content = null;
  try {
    const docRef = doc(db, "settings", "homepage");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      content = docSnap.data();
    }
  } catch (error) {
    console.error("Error fetching homepage content:", error);
  }

  // 2. Fetch categories for visual circular category nav
  let categories: any[] = [];
  try {
    const categoriesSnap = await getDocs(collection(db, "categories"));
    categories = categoriesSnap.docs
      .map(d => ({ id: d.id, ...d.data() } as any))
      .filter(c => c.status !== false)
      .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
      .slice(0, 8);
  } catch (err) {
    console.error("Error loading categories for homepage:", err);
  }

  // 3. Fetch featured & best-seller products
  let products: any[] = [];
  try {
    const productsSnap = await getDocs(
      query(collection(db, "products"), where("status", "==", "ACTIVE"), limit(12))
    );
    products = productsSnap.docs.map(d => ({ id: d.id, ...d.data() } as any));
  } catch (err) {
    console.error("Error loading products for homepage:", err);
  }

  const bestSellers = products.filter(p => p.isBestSeller).length > 0
    ? products.filter(p => p.isBestSeller).slice(0, 4)
    : products.slice(0, 4);

  const newArrivals = products.filter(p => p.isNewArrival).length > 0
    ? products.filter(p => p.isNewArrival).slice(0, 4)
    : products.slice(4, 8);

  return (
    <div className="flex flex-col gap-14 md:gap-24 pb-16 text-[#292825] relative">
      
      {/* 1. Hero Section: Editorial Carousel */}
      <HomeHeroSlider initialContent={content} />

      {/* 2. Shop by Category / Collections */}
      {categories.length > 0 && (
        <section className="fade-in-up">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-[#E6DDCF]/80 pb-4 gap-2">
            <div>
              <div className="luxe-badge mb-2">
                <Sparkles className="w-3 h-3 text-[#C9A45C]" />
                <span>Curated Living Collections</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#24483B] tracking-tight">
                Shop by <span className="italic font-normal">Atelier Collection</span>
              </h2>
            </div>
            <Link 
              href="/categories" 
              className="text-[#24483B] hover:text-[#C9A45C] font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 transition-colors group/link"
            >
              <span>Explore All Categories</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                href={`/shop?category=${cat.slug}`} 
                className="group luxe-card flex flex-col items-center text-center p-4 rounded-[28px] transition-all duration-300 relative overflow-hidden"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden relative mb-3 bg-[#FAF7F2] border-2 border-white shadow-xs group-hover:scale-105 transition-transform duration-500 ring-2 ring-[#EDE3D5] group-hover:ring-[#C9A45C]/60">
                  {cat.imageUrl ? (
                    <Image 
                      src={cat.imageUrl} 
                      alt={cat.name} 
                      fill 
                      sizes="96px" 
                      className="object-cover" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#24483B]">
                      <Gift className="w-7 h-7" />
                    </div>
                  )}
                </div>
                <h3 className="font-serif text-xs md:text-sm font-bold text-[#24483B] line-clamp-1 group-hover:text-[#C9A45C] transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-[#706E6B] mt-1 font-semibold tracking-wider uppercase group-hover:text-[#24483B] transition-colors">Explore →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 3. Handcrafted Best Sellers Section */}
      {bestSellers.length > 0 && (
        <section className="fade-in-up">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-[#E6DDCF]/80 pb-4 gap-2">
            <div>
              <div className="luxe-badge mb-2">
                <Star className="w-3 h-3 fill-[#C9A45C] text-[#C9A45C]" />
                <span>Cherished by 500+ Homes</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#24483B] tracking-tight">
                Artisan <span className="italic font-normal">Best Sellers</span>
              </h2>
            </div>
            <Link 
              href="/shop?sort=newest" 
              className="text-[#24483B] hover:text-[#C9A45C] font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 transition-colors group/link"
            >
              <span>View Full Selection</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Seasonal Spotlight: The Spring Bloom & Festive Torans Edit */}
      <section className="relative rounded-[36px] overflow-hidden bg-gradient-to-br from-[#FAF7F2] via-[#EDE3D5]/40 to-[#FAF7F2] border border-[#E6DDCF] p-8 md:p-14 fade-in-up shadow-[0_16px_40px_rgba(41,40,37,0.05)]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-radial from-[#C9A45C]/10 via-transparent to-transparent pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <div className="luxe-badge">
              <Sparkles className="w-3 h-3 text-[#C9A45C]" />
              <span>Haute Craftsmanship Showcase</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#24483B] leading-[1.14] tracking-tight">
              Everlasting Flora That <span className="italic font-normal">Never Fades or Wilts.</span>
            </h2>
            <p className="text-sm md:text-base text-[#5C5853] max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
              Meticulously crocheted stitch-by-stitch with certified organic milk cotton. Our botanicals capture nature’s grace while lasting a lifetime in your home.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start">
              <Link 
                href="/shop?category=crochet-flowers" 
                className="clay-btn px-8 py-3.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(36,72,59,0.28)]"
              >
                <span>Explore Floral Bouquets</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link 
                href="/shop?category=festive-torans" 
                className="clay-btn-secondary px-8 py-3.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center"
              >
                <span>Festive Door Torans</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-[28px] overflow-hidden relative aspect-[4/5] shadow-[0_16px_36px_rgba(41,40,37,0.1)] border-[3px] border-white group">
              <Image 
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800" 
                alt="Artisan Keepsake Floral Bouquet"
                fill
                sizes="(max-width: 768px) 50vw, 300px"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md py-2 px-3.5 rounded-2xl text-xs font-bold text-[#24483B] text-center shadow-xs border border-[#EDE3D5]">
                ✦ Keepsake Hampers
              </div>
            </div>

            <div className="rounded-[28px] overflow-hidden relative aspect-[4/5] shadow-[0_16px_36px_rgba(41,40,37,0.1)] border-[3px] border-white mt-6 group">
              <Image 
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800" 
                alt="Festive Handcrafted Floral Torans"
                fill
                sizes="(max-width: 768px) 50vw, 300px"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md py-2 px-3.5 rounded-2xl text-xs font-bold text-[#24483B] text-center shadow-xs border border-[#EDE3D5]">
                ✦ Festive Torans
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Handmade Brand Story: From Loom to Living Room */}
      <section className="py-14 px-6 md:px-14 bg-white rounded-[36px] border border-[#E6DDCF] shadow-[0_16px_40px_rgba(41,40,37,0.05)] fade-in-up relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-5 relative aspect-square sm:aspect-[4/3] md:aspect-[4/5] rounded-[32px] overflow-hidden border-[3px] border-white shadow-[0_16px_36px_rgba(41,40,37,0.08)]">
            <Image 
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1000" 
              alt="Artisan Craftswoman hands at work with crochet yarn"
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24483B]/90 via-[#24483B]/30 to-transparent flex items-end p-8">
              <p className="text-[#FAF7F2] font-serif text-sm sm:text-base italic leading-relaxed">
                “Every petal carries the quiet devotion, warmth, and care of human hands.”
              </p>
            </div>
          </div>

          <div className="md:col-span-7 space-y-6 md:pl-4">
            <div className="luxe-badge">
              <Sparkles className="w-3 h-3 text-[#C9A45C]" />
              <span>The Atelier Philosophy</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#24483B] leading-[1.15] tracking-tight">
              Slow Made with Love, <span className="italic font-normal">Designed to Stay Forever.</span>
            </h2>
            <p className="text-sm text-[#5C5853] leading-relaxed font-sans font-medium">
              In a world crowded with fast disposable plastics and assembly-line goods, Aura Craft champions the quiet dignity of slow craftsmanship. Each bloom, celebratory door toran, and bespoke gift box is hand-crocheted in India by regional women artisans using certified baby-safe milk cotton threads.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF]">
                <h4 className="font-serif font-bold text-base text-[#24483B] mb-1.5 flex items-center gap-1.5">
                  <span className="text-[#C9A45C]">✦</span>
                  <span>Zero Machine Waste</span>
                </h4>
                <p className="text-xs text-[#706E6B] leading-relaxed">Pure single-needle knotting with zero micro-plastics or industrial toxic dyes.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF]">
                <h4 className="font-serif font-bold text-base text-[#24483B] mb-1.5 flex items-center gap-1.5">
                  <span className="text-[#C9A45C]">✦</span>
                  <span>Dignified Livelihoods</span>
                </h4>
                <p className="text-xs text-[#706E6B] leading-relaxed">Directly empowering skilled rural and semi-urban women artisans across India.</p>
              </div>
            </div>
            <div className="pt-2">
              <Link href="/about" className="text-xs font-bold uppercase tracking-widest text-[#24483B] hover:text-[#C9A45C] inline-flex items-center gap-2 transition-colors group/link">
                <span>Read Our Full Heritage Story</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. New Arrivals Showcase */}
      {newArrivals.length > 0 && (
        <section className="fade-in-up">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-[#E6DDCF]/80 pb-4 gap-2">
            <div>
              <div className="luxe-badge mb-2">
                <Sparkles className="w-3 h-3 text-[#C9A45C]" />
                <span>The Seasonal Atelier Edit</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#24483B] tracking-tight">
                New Handmade <span className="italic font-normal">Arrivals</span>
              </h2>
            </div>
            <Link 
              href="/shop?new=true" 
              className="text-[#24483B] hover:text-[#C9A45C] font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 transition-colors group/link"
            >
              <span>View All New Releases</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
      {newArrivals.length > 0 && (
        <section className="fade-in-up">
          <div className="flex justify-between items-end mb-8 border-b border-[#E6DDCF] pb-4">
            <div>
              <div className="clay-badge mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span>Fresh Off The Loom</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#24483B]">
                New Handmade Arrivals
              </h2>
            </div>
            <Link 
              href="/shop?new=true" 
              className="text-[#24483B] hover:text-[#C9A45C] font-bold text-xs uppercase tracking-wider flex items-center gap-1 transition-colors"
            >
              <span>View all new items</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 7. Pinterest-Style Inspiration Moodboard ("Styled in Real Homes") */}
      <section className="fade-in-up">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="luxe-badge mb-2">
            <Sparkles className="w-3 h-3 text-[#C9A45C]" />
            <span>Living Aesthetics</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#24483B] mb-2 tracking-tight">
            Styled in <span className="italic font-normal">Real Homes</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#706E6B] font-medium">
            Discover how patrons bring everlasting warmth, botanical romance, and festive light into their personal spaces.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="group relative rounded-[28px] overflow-hidden aspect-[3/4] border-[3px] border-white shadow-[0_16px_36px_rgba(41,40,37,0.08)] bg-[#FAF7F2]">
            <Image 
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600" 
              alt="Bouquet on morning coffee table"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24483B]/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
              <p className="font-serif text-sm font-bold text-white mb-0.5">Bedside Morning Bloom</p>
              <span className="text-[10px] text-[#EDE3D5] tracking-wider uppercase">✦ Styled by Rhea • Mumbai</span>
            </div>
          </div>

          <div className="group relative rounded-[28px] overflow-hidden aspect-[3/4] border-[3px] border-white shadow-[0_16px_36px_rgba(41,40,37,0.08)] bg-[#FAF7F2]">
            <Image 
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600" 
              alt="Festive Toran at main entrance"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24483B]/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
              <p className="font-serif text-sm font-bold text-white mb-0.5">Festive Door Entrance</p>
              <span className="text-[10px] text-[#EDE3D5] tracking-wider uppercase">✦ Styled by Pooja • Pune</span>
            </div>
          </div>

          <div className="group relative rounded-[28px] overflow-hidden aspect-[3/4] border-[3px] border-white shadow-[0_16px_36px_rgba(41,40,37,0.08)] bg-[#FAF7F2]">
            <Image 
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600" 
              alt="Artisan Keepsake Gift Hamper Unboxing"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24483B]/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
              <p className="font-serif text-sm font-bold text-white mb-0.5">Wedding Keepsake Box</p>
              <span className="text-[10px] text-[#EDE3D5] tracking-wider uppercase">✦ Styled by Ananya • Kolkata</span>
            </div>
          </div>

          <div className="group relative rounded-[28px] overflow-hidden aspect-[3/4] border-[3px] border-white shadow-[0_16px_36px_rgba(41,40,37,0.08)] bg-[#FAF7F2]">
            <Image 
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=600" 
              alt="Ceramic vase with tulip bouquet"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24483B]/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
              <p className="font-serif text-sm font-bold text-white mb-0.5">Studio Desk Florals</p>
              <span className="text-[10px] text-[#EDE3D5] tracking-wider uppercase">✦ Styled by Sneha • Ahmedabad</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Brand Value / The Aura Craft Artisan Promise */}
      <section className="py-14 px-6 md:px-14 bg-gradient-to-br from-white via-[#FAF7F2] to-white rounded-[36px] border border-[#E6DDCF] shadow-[0_16px_40px_rgba(41,40,37,0.05)] fade-in-up">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="luxe-badge mb-2">
            <Sparkles className="w-3 h-3 text-[#C9A45C]" />
            <span>Guaranteed Excellence</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#24483B] mb-2 tracking-tight">
            The Aura Craft <span className="italic font-normal">Artisan Promise</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#706E6B] leading-relaxed font-medium">
            Every creation is spun from certified natural yarns and dispatched to your doorstep with meticulous heirloom packaging.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="luxe-card p-6 rounded-[28px] flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#24483B] text-[#EDE3D5] flex items-center justify-center mb-4 shadow-xs">
              <Heart className="w-5 h-5 text-[#C9A45C]" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#24483B] mb-1.5">100% Handcrafted</h3>
            <p className="text-xs text-[#706E6B] leading-relaxed font-sans">
              Meticulously knitted petal-by-petal by passionate Indian craftswomen without any machinery.
            </p>
          </div>

          <div className="luxe-card p-6 rounded-[28px] flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#24483B] text-[#EDE3D5] flex items-center justify-center mb-4 shadow-xs">
              <Palette className="w-5 h-5 text-[#C9A45C]" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#24483B] mb-1.5">Custom Colorways</h3>
            <p className="text-xs text-[#706E6B] leading-relaxed font-sans">
              Tailor any bouquet, toran, or wedding favor to harmonize with your personal interior palette.
            </p>
          </div>

          <div className="luxe-card p-6 rounded-[28px] flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#24483B] text-[#EDE3D5] flex items-center justify-center mb-4 shadow-xs">
              <Truck className="w-5 h-5 text-[#C9A45C]" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#24483B] mb-1.5">Fragile-Safe Packaging</h3>
            <p className="text-xs text-[#706E6B] leading-relaxed font-sans">
              Reinforced shockproof boxing ensures delicate petals arrive in pristine, un-creased condition.
            </p>
          </div>

          <div className="luxe-card p-6 rounded-[28px] flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#24483B] text-[#EDE3D5] flex items-center justify-center mb-4 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-[#C9A45C]" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#24483B] mb-1.5">Everlasting Flora</h3>
            <p className="text-xs text-[#706E6B] leading-relaxed font-sans">
              Unlike fresh blooms that wither in days, our crochet flora preserves its vibrant beauty forever.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Customer Stories / Verified Reviews Carousel */}
      <section className="fade-in-up">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="luxe-badge mb-2.5">
            <Star className="w-3 h-3 fill-[#C9A45C] text-[#C9A45C]" />
            <span>Patron Reflections</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#24483B] mb-2 tracking-tight">
            Cherished by <span className="italic font-normal">Discerning Homes Across India</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#706E6B] font-medium">
            Read heartfelt notes from collectors who have brought everlasting floral art and heirloom craft into their celebrations.
          </p>
        </div>

        {/* Aceternity Infinite Moving Reviews Marquee */}
        <InfiniteMovingCards
          items={[
            {
              id: 1,
              quote: "Ordered the sunflower and rose bouquet for my sister's graduation. The stitching and packaging exceeded my expectations. She keeps it on her study desk!",
              name: "Rhea Deshmukh",
              title: "Mumbai • Verified Patron",
              rating: 5,
            },
            {
              id: 2,
              quote: "The festive toran is stunning! It looks so rich on our front entrance door. Beautifully crafted with high quality yarn that doesn't fray.",
              name: "Pooja Kulkarni",
              title: "Pune • Verified Patron",
              rating: 5,
            },
            {
              id: 3,
              quote: "Requested custom pastel colors for a wedding hamper gift. The artisan team was super responsive on WhatsApp and delivered right on time.",
              name: "Aditya Sharma",
              title: "Bengaluru • Verified Patron",
              rating: 5,
            },
            {
              id: 4,
              quote: "The crochet tulip bunch brought such a delicate warmth to my living room. Never wilts, beautifully wrapped with craft paper and satin ribbon.",
              name: "Ananya Roy",
              title: "Kolkata • Verified Patron",
              rating: 5,
            },
            {
              id: 5,
              quote: "Got the brass kada along with chocolate box for my fiancé. The unboxing experience felt super premium and handcrafted with immense care.",
              name: "Sneha Patel",
              title: "Ahmedabad • Verified Patron",
              rating: 5,
            },
          ]}
          speed="slow"
        />

        <div className="text-center mt-6">
          <Link 
            href="/reviews" 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#24483B] hover:text-[#C9A45C] transition-colors group/link"
          >
            <span>Read All Verified Customer Notes</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* 10. Bespoke Custom Orders Callout */}
      <BackgroundGradient containerClassName="w-full">
        <section className="p-8 md:p-14 rounded-[35px] bg-gradient-to-br from-[#24483B] via-[#1D3B30] to-[#142921] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_24px_60px_rgba(36,72,59,0.3),_inset_0_1px_2px_rgba(255,255,255,0.25)] border border-[#C9A45C]/30 relative overflow-hidden">
          <div className="max-w-xl text-center md:text-left relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 text-[#EDE3D5] font-bold text-xs uppercase tracking-widest mb-3.5 backdrop-blur-md border border-white/20">
              <Sparkles className="w-3 h-3 text-[#C9A45C]" />
              <span>Atelier Concierge Service</span>
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-3 tracking-tight text-[#FAF7F2]">
              Commission a <span className="italic font-normal">Bespoke Creation</span>
            </h2>
            <p className="font-sans text-[#EDE3D5]/90 text-xs md:text-sm leading-relaxed font-medium">
              Need personalized floral colorways for a luxury wedding, baby shower favors, or customized festive hampers? Our head artisans will handcraft your vision stitch-by-stitch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto relative z-10">
            <Link
              href="/custom-gifts"
              className="px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-wider text-[#24483B] bg-[#EDE3D5] hover:bg-white transition-all text-center shadow-lg hover:shadow-xl hover:scale-102"
            >
              Curate Custom Box →
            </Link>
            <a
              href="https://wa.me/919324488603?text=Hi%20Aura%20Craft%2C%20I%20want%20to%20discuss%20a%20custom%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-all text-center backdrop-blur-md hover:scale-102"
            >
              VIP Artisan Concierge
            </a>
          </div>
        </section>
      </BackgroundGradient>

    </div>
  );
}
