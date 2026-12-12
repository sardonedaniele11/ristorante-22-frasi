"use client";

import React, { useRef, useState } from "react";
import { Sparkles, Play, Pause, VolumeX, Film } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface BistroVideo {
  id: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  description: string;
  descriptionEn: string;
  tag: string;
  tagEn: string;
  src: string;
  poster: string;
}

const bistroVideos: BistroVideo[] = [
  {
    id: "video-1",
    title: "Creazioni & Piatti dello Chef",
    titleEn: "Chef's Creations & Dishes",
    subtitle: "Cucina Tipica Barese",
    subtitleEn: "Traditional Bari Cuisine",
    description: "La preparazione accurata e la dedizione per le materie prime fresche nel bistrò di Via Putignani.",
    descriptionEn: "Careful preparation and dedication to fresh local ingredients in our Via Putignani bistro.",
    tag: "Cucina & Specialità",
    tagEn: "Kitchen & Specialties",
    src: "/videos/video-bistro-1.mp4",
    poster: "/videos/video-bistro-1-poster.jpg",
  },
  {
    id: "video-2",
    title: "Bombette Pugliesi Artigianali",
    titleEn: "Artisanal Apulian Bombette",
    subtitle: "Fatte a Mano al Momento",
    subtitleEn: "Handmade Fresh to Order",
    description: "La regina della tradizione pugliese: involtini di carne fresca preparati a regola d'arte per la brace.",
    descriptionEn: "The queen of Apulian tradition: fresh meat rolls expertly prepared for the charcoal grill.",
    tag: "Bombette & Brace",
    tagEn: "Bombette & Grill",
    src: "/videos/video-bistro-2.mp4",
    poster: "/videos/video-bistro-2-poster.jpg",
  },
];

export default function VideoSection() {
  const { lang, t } = useLanguage();
  const [playingStates, setPlayingStates] = useState<Record<string, boolean>>({
    "video-1": true,
    "video-2": true,
  });

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const togglePlay = (id: string) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setPlayingStates((prev) => ({ ...prev, [id]: true }));
    } else {
      video.pause();
      setPlayingStates((prev) => ({ ...prev, [id]: false }));
    }
  };

  return (
    <section id="video" className="py-10 sm:py-16 bg-[#fbf8f2] text-[#26170d] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f2e7d5] border border-[#d6be9f] text-[#8c1d28] text-[10px] sm:text-xs uppercase tracking-widest font-bold mb-3 shadow-xs">
            <Film className="w-3.5 h-3.5 text-[#8c1d28]" />
            <span>{t("Video & Atmosfera dal Vivo", "Live Video & Atmosphere")}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#26170d] tracking-tight mb-2 sm:mb-3">
            {t(
              <>
                Vivi l&apos;Esperienza <span className="text-[#8c1d28] italic">22 Frasi</span>
              </>,
              <>
                Live the <span className="text-[#8c1d28] italic">22 Frasi</span> Experience
              </>
            )}
          </h2>

          <p className="text-xs sm:text-sm text-[#6d5644] font-light leading-relaxed max-w-lg mx-auto">
            {t(
              "Scorci dalla nostra cucina nel centro di Bari: la preparazione delle celebri bombette e i piatti autentici della tradizione barese.",
              "Glimpses from our kitchen in central Bari: the preparation of our famous bombette and authentic Bari dishes."
            )}
          </p>

          <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#6d5644] bg-white px-3 py-1 rounded-full border border-[#dfcfb9] shadow-xs">
            <VolumeX className="w-3.5 h-3.5 text-[#8c1d28]" />
            <span>{t("Video senza audio per una navigazione silenziosa e scorrevole", "Muted videos for smooth, quiet browsing")}</span>
          </div>
        </div>

        {/* Video Reel Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-2xl mx-auto">
          {bistroVideos.map((video) => {
            const isPlaying = playingStates[video.id] ?? true;

            return (
              <div
                key={video.id}
                className="group relative rounded-2xl overflow-hidden bg-white border border-[#dfcfb9] hover:border-[#8c1d28] shadow-sm transition-all duration-300 flex flex-col"
              >
                {/* Vertical Video Container */}
                <div
                  className="relative aspect-[9/15] sm:aspect-[9/16] w-full bg-black overflow-hidden cursor-pointer select-none"
                  onClick={() => togglePlay(video.id)}
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[video.id] = el;
                    }}
                    src={video.src}
                    poster={video.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md border border-[#dfcfb9] text-[10px] font-mono uppercase tracking-wider text-[#8c1d28] font-bold shadow-xs">
                      {lang === "en" ? video.tagEn : video.tag}
                    </span>

                    <span className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10" title={t("Senza audio", "Muted")}>
                      <VolumeX className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Play / Pause indicator button */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div
                      className={`w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-[#d89d42]/70 text-white flex items-center justify-center transition-all duration-300 shadow-xl ${
                        isPlaying ? "opacity-0 group-hover:opacity-85" : "opacity-95 scale-110"
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5 text-[#d89d42]" />
                      ) : (
                        <Play className="w-5 h-5 text-[#d89d42] fill-[#d89d42] ml-0.5" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Info Details */}
                <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <span className="text-[10px] font-serif uppercase tracking-widest text-[#8c1d28] font-bold block mb-1">
                      {lang === "en" ? video.subtitleEn : video.subtitle}
                    </span>
                    <h3 className="text-base font-serif font-bold text-[#26170d] mb-1.5 leading-tight group-hover:text-[#8c1d28] transition-colors">
                      {lang === "en" ? video.titleEn : video.title}
                    </h3>
                    <p className="text-xs text-[#6d5644] font-light leading-relaxed">
                      {lang === "en" ? video.descriptionEn : video.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#ebdcc8] flex items-center justify-between text-[11px] text-[#6d5644]">
                    <span className="flex items-center gap-1 font-serif">
                      <Sparkles className="w-3 h-3 text-[#d89d42]" />
                      <span>22 Frasi • Bari Centro</span>
                    </span>
                    <button
                      onClick={() => togglePlay(video.id)}
                      className="text-[#8c1d28] hover:text-[#5a1017] font-semibold cursor-pointer"
                    >
                      {isPlaying ? t("Pausa", "Pause") : t("Riproduci", "Play")}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
