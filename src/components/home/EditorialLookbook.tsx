"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, Eye, Clock, ShieldCheck, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LookbookHotspot {
  id: string;
  name: string;
  category: string;
  price: string;
  craftTime: string;
  slug: string;
  imageUrl: string;
  // Position in percentage
  x: number;
  y: number;
}

interface LookbookScene {
  id: string;
  title: string;
  subtitle: string;
  roomName: string;
  sceneImage: string;
  hotspots: LookbookHotspot[];
}

const LOOKBOOK_SCENES: LookbookScene[] = [
  {
    id: "botanical-salon",
    title: "The Botanical Salon",
    subtitle: "Sun-drenched morning study styled with everlasting crochet flora and ceramic vases.",
    roomName: "Living Room & Study",
    sceneImage: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=1600",
    hotspots: [
      {
        id: "hs-1",
        name: "Signature Sunflower & Daisy Bouquet",
        category: "Everlasting Blooms",
        price: "₹899",
        craftTime: "14h Hand-Crocheted",
        slug: "shop?category=crochet-bouquets",
        imageUrl: "https://images.unsplash.com/photo-1599827552599-4f51e0db01cb?auto=format&fit=crop&q=80&w=600",
        x: 32,
        y: 48,
      },
      {
        id: "hs-2",
        name: "Vintage Velvet Keepsake Gift Box",
        category: "Custom Gift Studio",
        price: "₹1,499",
        craftTime: "Hand-Assembled with Wax Seal",
        slug: "custom-gifts",
        imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600",
        x: 64,
        y: 68,
      },
    ],
  },
  {
    id: "festive-courtyard",
    title: "The Festive Entrance",
    subtitle: "Auspicious door torans with hand-crocheted marigolds and tinkling golden brass bells.",
    roomName: "Main Doorway & Foyer",
    sceneImage: "https://images.unsplash.com/photo-1615526676136-2244bbd1b585?auto=format&fit=crop&q=80&w=1600",
    hotspots: [
      {
        id: "hs-3",
        name: "Marigold & Lotus Brass Bell Toran",
        category: "Festive Torans",
        price: "₹1,249",
        craftTime: "18h Hand-Knitted",
        slug: "shop?category=crochet-torans",
        imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600",
        x: 50,
        y: 35,
      },
      {
        id: "hs-4",
        name: "Handcrafted Brass Kada & Daisy Choker",
        category: "Artisan Adornments",
        price: "From ₹499",
        craftTime: "Hypoallergenic Surgical Steel",
        slug: "shop?category=jewellery",
        imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600",
        x: 75,
        y: 62,
      },
    ],
  },
];

export function EditorialLookbook() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    LOOKBOOK_SCENES[0].hotspots[0].id
  );

  const currentScene = LOOKBOOK_SCENES[activeSceneIndex];
  const activeHotspot =
    currentScene.hotspots.find((h) => h.id === activeHotspotId) ||
    currentScene.hotspots[0];

  return (
    <section className="fade-in-up my-12 md:my-16">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-[#E6DDCF]/80 pb-4 gap-3">
        <div>
          <div className="luxe-badge mb-2">
            <Sparkles className="w-3 h-3 text-[#C9A45C]" />
            <span>Interactive Editorial Lookbook • Vol. I</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#24483B] tracking-tight">
            Curated Living <span className="italic font-normal">Spaces</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#706E6B] font-medium mt-1">
            Explore how our handmade crochet treasures bring soul, warmth, and everlasting botanicals into real rooms.
          </p>
        </div>

        {/* Scene Selector Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-[#FAF7F2] rounded-2xl border border-[#E6DDCF] shadow-2xs">
          {LOOKBOOK_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => {
                setActiveSceneIndex(idx);
                setActiveHotspotId(scene.hotspots[0].id);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSceneIndex === idx
                  ? "bg-[#24483B] text-white shadow-xs"
                  : "text-[#706E6B] hover:text-[#24483B]"
              }`}
            >
              {scene.roomName}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative rounded-[32px] md:rounded-[40px] overflow-hidden border border-[#E6DDCF] shadow-[0_20px_50px_rgba(41,40,37,0.08)] bg-[#FAF7F2]">
        
        {/* Background Editorial Scene Image */}
        <div className="relative aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
          <Image
            src={currentScene.sceneImage}
            alt={currentScene.title}
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-1000 ease-out"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30 pointer-events-none" />

          {/* Editorial Title Overlay Top Left */}
          <div className="absolute top-5 left-5 md:top-8 md:left-8 text-white max-w-sm pointer-events-none z-10">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#EDE3D5] block mb-1">
              Atelier Interior Edit
            </span>
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-[#FAF7F2] drop-shadow-xs">
              {currentScene.title}
            </h3>
            <p className="text-xs text-[#EDE3D5]/80 mt-1 hidden sm:block leading-relaxed">
              {currentScene.subtitle}
            </p>
          </div>

          {/* Interactive Hotspot Pins */}
          {currentScene.hotspots.map((hs, index) => {
            const isSelected = hs.id === activeHotspotId;
            return (
              <div
                key={hs.id}
                style={{ top: `${hs.y}%`, left: `${hs.x}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
                onClick={() => setActiveHotspotId(hs.id)}
              >
                <div className="relative group/pin">
                  {/* Outer pulse wave */}
                  <span
                    className={`absolute -inset-3 rounded-full bg-[#C9A45C] transition-opacity duration-300 ${
                      isSelected ? "animate-ping opacity-60" : "opacity-0 group-hover/pin:opacity-30"
                    }`}
                  />
                  
                  {/* Pin core */}
                  <button
                    type="button"
                    className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-lg border-2 ${
                      isSelected
                        ? "bg-[#24483B] text-[#EDE3D5] border-[#C9A45C] scale-110 ring-4 ring-[#C9A45C]/30"
                        : "bg-white/90 backdrop-blur-md text-[#24483B] border-white hover:scale-105"
                    }`}
                    aria-label={`View ${hs.name}`}
                  >
                    <span className="text-[#C9A45C]">✦</span>
                    <span className="ml-0.5">{index + 1}</span>
                  </button>
                </div>
              </div>
            );
          })}

          {/* Floating Product Spotlight Card (Desktop bottom-right corner) */}
          <AnimatePresence mode="wait">
            {activeHotspot && (
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:flex absolute bottom-6 right-6 z-30 bg-white/95 backdrop-blur-md p-4 rounded-3xl border border-[#EDE3D5] shadow-2xl max-w-sm w-full gap-4 items-center"
              >
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-[#FAF7F2] border border-[#EDE3D5]">
                  <Image
                    src={activeHotspot.imageUrl}
                    alt={activeHotspot.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-[#C9A45C] mb-0.5">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{activeHotspot.category}</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#24483B] line-clamp-1">
                    {activeHotspot.name}
                  </h4>
                  <p className="text-[11px] text-[#706E6B] flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-[#C9A45C]" />
                    <span>{activeHotspot.craftTime}</span>
                  </p>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#EDE3D5]/80">
                    <span className="font-serif font-bold text-sm text-[#24483B]">
                      {activeHotspot.price}
                    </span>
                    <Link
                      href={`/${activeHotspot.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#24483B] hover:text-[#C9A45C] transition-colors group/btn"
                    >
                      <span>Explore Piece</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Spotlight Card Tray */}
        {activeHotspot && (
          <div className="sm:hidden p-4 bg-white border-t border-[#EDE3D5] flex gap-3.5 items-center">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#FAF7F2] border border-[#EDE3D5]">
              <Image
                src={activeHotspot.imageUrl}
                alt={activeHotspot.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[9px] uppercase tracking-wider font-bold text-[#C9A45C] block">
                {activeHotspot.category}
              </span>
              <h4 className="font-serif font-bold text-xs text-[#24483B] line-clamp-1">
                {activeHotspot.name}
              </h4>
              <p className="text-[10px] text-[#706E6B] mt-0.5 font-medium">
                {activeHotspot.craftTime}
              </p>
              <div className="flex items-center justify-between mt-1">
                <span className="font-serif font-bold text-xs text-[#24483B]">
                  {activeHotspot.price}
                </span>
                <Link
                  href={`/${activeHotspot.slug}`}
                  className="text-[10px] font-bold text-[#24483B] uppercase tracking-wider flex items-center gap-0.5"
                >
                  <span>View Details →</span>
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
