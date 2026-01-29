"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, Terminal } from "lucide-react";
import { MediaItem } from "@/content/problems"; // Ensure this type is exported from content/problems.ts

export default function GalleryModal({ 
  items, 
  initialIndex = 0, 
  onClose 
}: { 
  items: MediaItem[]; 
  initialIndex?: number; 
  onClose: () => void 
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // Lock scroll
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset"; // Unlock scroll
    };
  }, [currentIndex]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % items.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  
  const currentItem = items[currentIndex];

  if (!currentItem) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex items-center justify-center">
      
      {/* --- Toolbar --- */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-50 border-b border-green-900/30 bg-black/50">
        <div className="flex items-center gap-2 text-green-500 text-xs font-mono uppercase tracking-widest">
           <Terminal size={14} />
           <span>Asset_Viewer_v2.0</span>
           <span className="text-zinc-600">
             [{currentIndex + 1}/{items.length}]
           </span>
        </div>
        <button onClick={onClose} className="text-green-500 hover:text-white transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* --- Main Content --- */}
      <div className="relative w-full h-full max-w-7xl max-h-[85vh] p-4 flex items-center justify-center">
        
        {currentItem.type === "video" ? (
          <video 
            src={currentItem.src} 
            controls 
            autoPlay 
            className="max-w-full max-h-full border border-green-900/50 shadow-[0_0_30px_rgba(34,197,94,0.1)]" 
          />
        ) : (
          <img 
            src={currentItem.src} 
            alt={currentItem.caption} 
            className="max-w-full max-h-full object-contain border border-green-900/50 shadow-[0_0_30px_rgba(34,197,94,0.1)]" 
          />
        )}

        {/* Caption Overlay */}
        <div className="absolute bottom-8 bg-black/80 border border-green-900/50 px-4 py-2 text-green-400 font-mono text-sm max-w-xl text-center">
            {currentItem.caption}
        </div>
      </div>

      {/* --- Navigation Buttons --- */}
      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-green-800 hover:text-green-400 transition-colors hover:bg-green-900/10 border border-transparent hover:border-green-800 rounded-full"
      >
        <ChevronLeft size={32} />
      </button>

      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-green-800 hover:text-green-400 transition-colors hover:bg-green-900/10 border border-transparent hover:border-green-800 rounded-full"
      >
        <ChevronRight size={32} />
      </button>

    </div>
  );
}