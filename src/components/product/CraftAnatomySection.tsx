"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles, Feather, Clock, ShieldCheck, Heart, Info, Check, Eye } from "lucide-react";

interface CraftAnatomySectionProps {
  productName: string;
  categoryName?: string;
  material?: string;
}

export function CraftAnatomySection({
  productName,
  categoryName,
  material,
}: CraftAnatomySectionProps) {
  const [activeTab, setActiveTab] = useState<"yarn" | "craft" | "structure" | "care">("yarn");

  return (
    <section className="my-14 p-6 sm:p-10 rounded-[36px] bg-white border border-[#E6DDCF] shadow-[0_16px_40px_rgba(41,40,37,0.04)] fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end pb-6 border-b border-[#E6DDCF] gap-4">
        <div>
          <div className="luxe-badge mb-2">
            <Sparkles className="w-3 h-3 text-[#C9A45C]" />
            <span>Atelier Transparency &amp; Provenance</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#24483B] tracking-tight">
            Artisanal Anatomy &amp; <span className="italic font-normal">Craft Story</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#706E6B] font-medium mt-1">
            Every stitch in {productName} is patiently guided by skilled Indian craftswomen without any machinery.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-[#FAF7F2] rounded-2xl border border-[#E6DDCF] self-stretch sm:self-auto overflow-x-auto scrollbar-hide">
          <button
            type="button"
            onClick={() => setActiveTab("yarn")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "yarn"
                ? "bg-[#24483B] text-white shadow-xs"
                : "text-[#706E6B] hover:text-[#24483B]"
            }`}
          >
            🧶 The Yarn
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("craft")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "craft"
                ? "bg-[#24483B] text-white shadow-xs"
                : "text-[#706E6B] hover:text-[#24483B]"
            }`}
          >
            ⏱️ Craft Hours
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("structure")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "structure"
                ? "bg-[#24483B] text-white shadow-xs"
                : "text-[#706E6B] hover:text-[#24483B]"
            }`}
          >
            🌿 Internal Core
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("care")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "care"
                ? "bg-[#24483B] text-white shadow-xs"
                : "text-[#706E6B] hover:text-[#24483B]"
            }`}
          >
            🕊️ Care Ritual
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      <div className="pt-8">
        {activeTab === "yarn" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">🌿</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Certified 5-Ply Milk Cotton</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Spun from gentle cotton fibers blended with milk casein protein. Incredibly soft to the touch, hypoallergenic, and completely free of rough scratchy plastics.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">🎨</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Vibrant Botanical Steaming</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Yarns are vat-dyed and steam-set in small batches. Petals maintain rich pastel and earthy tones that will never wilt, yellow, or fade in ambient room light.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">✨</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Anti-Pilling Fiber Weave</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Tightly spun yarn strands resist fraying and fuzziness over years of display, creating a clean sculptured silhouette in any vase.
              </p>
            </div>
          </div>
        )}

        {activeTab === "craft" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">🪡</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">100% Single-Hook Knotting</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Unlike mass-market machine-stamped artificial plastic flowers, each petal is individually formed using traditional crochet hooks, giving natural organic variation.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">⏳</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">12 to 18 Hours of Patient Labor</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                From center pistil to outer layered petals, leaves, and stem wrapping, every piece represents hours of dedicated human concentration.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">👩‍🎨</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Fair Wages &amp; Empowerment</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Every purchase directly finances ethical artisan livelihoods, helping regional women artisans earn independent dignified income from their craft.
              </p>
            </div>
          </div>
        )}

        {activeTab === "structure" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">🪴</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Flexible Floral Wire Core</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Concealed inside the stem is a malleable, rust-proof wire core allowing you to bend, angle, and shape the blossom dynamically to suit tall or short vases.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">🧵</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Seamless Yarn Binding</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Stems are hand-wrapped seamlessly with matching botanical green yarn, with zero visible tape, glue leaks, or rough metallic edges.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">📦</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Rigid Keepsake Box Packaging</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Dispatched inside thick shock-absorbing craft cartons with tissue wrapping to ensure zero petal crushing during pan-India transit.
              </p>
            </div>
          </div>
        )}

        {activeTab === "care" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">💨</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Gently Dusting Off</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Use a clean cosmetic powder blush brush or a hair dryer on the coolest, lowest speed setting to sweep dust off petals once a month.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">💧</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Spot Cleaning</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                In case of spills, lightly dab with a cotton swab dampened with mild baby soap. Do not soak in a washing machine or submerge in water.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DDCF] space-y-2">
              <span className="text-xl">☀️</span>
              <h4 className="font-serif font-bold text-sm text-[#24483B]">Lighting &amp; Placement</h4>
              <p className="text-xs text-[#706E6B] leading-relaxed">
                Safe for bedrooms, dining consoles, study desks, and mandir altars. Avoid prolonged scorching direct outdoor monsoon humidity.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Provenance Stamp Banner */}
      <div className="mt-8 pt-6 border-t border-[#E6DDCF] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FAF7F2]/60 p-4 rounded-2xl text-xs text-[#706E6B]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#24483B] text-[#EDE3D5] flex items-center justify-center font-serif font-bold text-sm border border-[#C9A45C]">
            AC
          </div>
          <div>
            <span className="font-serif font-bold text-xs text-[#24483B] block">
              Certified Aura Craft Atelier Provenance
            </span>
            <span className="text-[11px] text-[#706E6B]">
              Handcrafted in Mumbai Studio • 100% Everlasting Floral Art
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 font-semibold text-[11px] text-[#24483B]">
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-emerald-600" /> 0% Synthetic Acrylic
          </span>
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-emerald-600" /> Non-Wilting Keepsake
          </span>
        </div>
      </div>
    </section>
  );
}
