"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeader, sectionTypography } from "@/components/ui/section";
import { useState, useEffect, useCallback } from "react";
import {
  X,
  Images,
  ChevronLeft,
  ChevronRight,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryAlbum {
  id: string;
  title: string;
  description: string;
  date: string;
  folder: string;
  images: string[];
}

function gallerySrc(folder: string, file: string) {
  return `/Gallery/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;
}

const albums: GalleryAlbum[] = [
  {
    id: "ieee-xtreme-19",
    title: "IEEE Xtreme 19.0",
    description: "Competitive programming experience with the NPKoders team.",
    date: "2025",
    folder: "IEEE_XTREME_19.0",
    images: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
  },
  {
    id: "ieee-xtreme-18",
    title: "IEEE Xtreme 18.0",
    description: "24-hour global programming competition highlights.",
    date: "2024",
    folder: "IEEE_XTREME_18.0",
    images: ["1.jpg", "2.jpg", "3.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"],
  },
  {
    id: "ieee-yspl-summit",
    title: "IEEE YSPL Summit",
    description: "Youth leadership summit participation and networking.",
    date: "2025",
    folder: "IEEE_YSPL_SUMMIT",
    images: ["1.jpeg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
  },
  {
    id: "inter-faculty-cricket",
    title: "Inter Faculty Cricket Match",
    description: "Championship moments from the 2024 inter faculty tournament.",
    date: "2024",
    folder: "Inter Faculty Cricket Match -2024",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg", "7.jpeg"],
  },
  {
    id: "anuradhapura-adca",
    title: "Anuradhapura Div III Cricket Tournament",
    description: "ADCA Awards Ceremony 2023 & 2024 celebration.",
    date: "2023 & 2024",
    folder:
      "𝗔𝗻𝘂𝗿𝗮𝗱𝗵𝗮𝗽𝘂𝗿𝗮 𝗗𝗶𝘃 𝗜𝗜𝗜 𝗖𝗿𝗶𝗰𝗸𝗲𝘁 𝗧𝗼𝘂𝗿𝗻𝗮𝗺𝗲𝗻𝘁 - 𝗔𝗗𝗖𝗔 𝗔𝘄𝗮𝗿𝗱𝘀 𝗖𝗲𝗿𝗲𝗺𝗼𝗻𝘆 2023 & 2024",
    images: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
  },
];

export function Gallery() {
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeAlbum = useCallback(() => {
    setSelectedAlbum(null);
    setLightboxIndex(null);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const goToPrev = useCallback(() => {
    if (!selectedAlbum || lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === 0 ? selectedAlbum.images.length - 1 : lightboxIndex - 1
    );
  }, [selectedAlbum, lightboxIndex]);

  const goToNext = useCallback(() => {
    if (!selectedAlbum || lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === selectedAlbum.images.length - 1 ? 0 : lightboxIndex + 1
    );
  }, [selectedAlbum, lightboxIndex]);

  useEffect(() => {
    if (selectedAlbum || lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedAlbum, lightboxIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) {
        if (e.key === "Escape" && selectedAlbum) closeAlbum();
        return;
      }
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, selectedAlbum, closeAlbum, closeLightbox, goToPrev, goToNext]);

  return (
    <Section id="gallery" className="relative py-16 md:py-30">
      <SectionHeader
        label="Moments"
        title="Photo Gallery"
        description="A collection of memories from competitions, leadership events, and sports achievements."
        align="center"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {albums.map((album, idx) => {
          const cover = gallerySrc(album.folder, album.images[0]);
          return (
            <motion.article
              key={album.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              onClick={() => setSelectedAlbum(album)}
              className="group cursor-pointer flex flex-col overflow-hidden bg-[#1e2333]/80 backdrop-blur-md border border-white/10 rounded-2xl hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={cover}
                  alt={album.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f131d] via-[#0f131d]/40 to-transparent" />
                <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-xs font-semibold text-white">
                  <Images className="w-3.5 h-3.5" />
                  {album.images.length}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <div className="inline-flex items-center gap-1.5 text-blue-400 text-xs font-semibold mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  {album.date}
                </div>
                <h3
                  className={cn(
                    sectionTypography.cardTitle,
                    "font-bold mb-2 tracking-tight group-hover:text-blue-300 transition-colors line-clamp-2"
                  )}
                >
                  {album.title}
                </h3>
                <p
                  className={cn(
                    sectionTypography.caption,
                    "text-foreground/60 leading-relaxed mb-4 line-clamp-2 flex-grow"
                  )}
                >
                  {album.description}
                </p>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400">
                  View Album
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Album Modal */}
      <AnimatePresence>
        {selectedAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-8"
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              onClick={closeAlbum}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              className="relative w-full max-w-6xl max-h-[92vh] bg-card border border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
            >
              <div className="p-4 sm:p-6 md:p-8 border-b border-white/10 flex items-start sm:items-center justify-between gap-4 bg-white/5">
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold truncate">
                    {selectedAlbum.title}
                  </h3>
                  <p className="text-foreground/60 text-sm mt-1">
                    {selectedAlbum.date} · {selectedAlbum.images.length} photos
                  </p>
                </div>
                <button
                  onClick={closeAlbum}
                  className="w-10 h-10 flex-shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:text-red-400 transition-colors"
                  aria-label="Close album"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 sm:p-6 md:p-8 overflow-y-auto">
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 md:gap-5">
                  {selectedAlbum.images.map((file, idx) => {
                    const src = gallerySrc(selectedAlbum.folder, file);
                    return (
                      <motion.button
                        key={file + idx}
                        type="button"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.04 }}
                        onClick={() => setLightboxIndex(idx)}
                        className="group relative aspect-square rounded-xl overflow-hidden border border-white/10 bg-[#131722] hover:border-blue-500/40 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <img
                          src={src}
                          alt={`${selectedAlbum.title} photo ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedAlbum && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
          >
            <div
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              onClick={closeLightbox}
            />

            <button
              onClick={goToPrev}
              className="absolute left-2 sm:left-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-2 sm:right-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4, bounce: 0 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center z-10"
            >
              <button
                onClick={closeLightbox}
                className="absolute -top-10 sm:-top-12 right-0 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-red-500 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={gallerySrc(
                  selectedAlbum.folder,
                  selectedAlbum.images[lightboxIndex]
                )}
                alt={`${selectedAlbum.title} photo ${lightboxIndex + 1}`}
                className="max-w-full max-h-[75vh] sm:max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />

              <p className="mt-3 text-sm text-white/60 font-medium">
                {lightboxIndex + 1} / {selectedAlbum.images.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
