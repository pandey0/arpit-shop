"use client";

import { useState } from "react";
import { Maximize2, X, Play, Image as ImageIcon } from "lucide-react";
import clsx from "clsx";

type MediaItem = {
  type: "image" | "video";
  src: string;
  caption: string;
};

export default function ProjectGallery({ items }: { items: MediaItem[] }) {
  const [selected, setSelected] = useState<MediaItem | null>(null);

  return (
    <div className="my-12">
      <div className="flex items-center gap-2 mb-4 border-b border-green-900/30 pb-2">
        <ImageIcon size={16} className="text-green-500" />
        <h3 className="text-sm font-bold text-green-400 uppercase tracking-widest">
          Visual_Evidence_Log
        </h3>
        <span className="text-[10px] text-green-800 ml-auto font-mono">
          {items.length} ASSETS FOUND
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, idx) => (
          <div 
            key={idx}
            onClick={() => setSelected(item)}
            className="group relative aspect-video bg-black border border-green-900/50 cursor-pointer overflow-hidden hover:border-green-500/50 transition-all"
          >
            {/* Scanline Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
            
            {/* Media Preview */}
            {item.type === "video" ? (
               <div className="w-full h-full flex items-center justify-center bg-green-950/20">
                 <Play className="text-green-500 w-12 h-12 opacity-50 group-hover:opacity-100 transition-opacity" />
               </div>
            ) : (
              <img 
                src={item.src} 
                alt={item.caption}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
              />
            )}

            {/* Corner Markers */}
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-green-500 opacity-50"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-green-500 opacity-50"></div>

            {/* Caption Overlay */}
            <div className="absolute bottom-0 left-0 w-full bg-black/80 p-2 border-t border-green-900/50 flex justify-between items-center translate-y-full group-hover:translate-y-0 transition-transform">
              <span className="text-[10px] font-mono text-green-400 uppercase truncate max-w-[80%]">
                {item.caption}
              </span>
              <Maximize2 size={12} className="text-green-600" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
          <button 
            onClick={() => setSelected(null)}
            className="absolute top-8 right-8 text-green-500 hover:text-white"
          >
            <X size={24} />
          </button>
          
          <div className="max-w-5xl w-full border border-green-900/50 bg-black p-1">
            {selected.type === "video" ? (
              <video src={selected.src} controls autoPlay className="w-full h-auto" />
            ) : (
              <img src={selected.src} alt={selected.caption} className="w-full h-auto" />
            )}
            <div className="p-3 bg-green-950/10 border-t border-green-900/50 font-mono text-xs text-green-400">
               {selected.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}