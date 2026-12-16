"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function AboutVideoBanner() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative flex h-[480px] items-center justify-center overflow-hidden bg-[#2C2F24] sm:h-[690px]">
      <img
        src="/figma/e9e9ac16daa31599.png"
        alt="Inside Bistro Bliss dining room"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#2C2F24]/85"
      />

      <div className="relative z-10 mx-auto max-w-[640px] px-4 text-center">
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play kitchen story preview"
          className="mx-auto flex h-[106px] w-[106px] items-center justify-center transition hover:scale-105"
        >
          <img
            src="/figma/ca83d92f8874949a.svg"
            alt="Play"
            width={106}
            height={106}
          />
        </button>

        <h2 className="mt-8 font-display text-[36px] font-medium leading-[1.15] text-white sm:text-[55px] sm:leading-[60.5px]">
          Feel the authentic &amp; original taste from us
        </h2>
      </div>

      {playing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bistro Bliss Kitchen Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#2C2F24] p-6 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setPlaying(false)}
              aria-label="Close preview"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-display text-2xl font-medium">
              Behind the Pass at Bistro Bliss
            </h3>
            <p className="mt-2 text-sm text-[#ADB29E]">
              Every morning begins at 5:30 AM with local market produce, cold-pressed
              sauces, and hearth-baked breads.
            </p>
            <div className="mt-5 overflow-hidden rounded-xl">
              <img
                src="/figma/4a0e5d645eb59c2d.png"
                alt="Chefs preparing dishes in the Bistro Bliss kitchen"
                className="h-72 w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
