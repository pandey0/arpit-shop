"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ArrowRight, Terminal, Database, Shield, Cpu, X } from "lucide-react";
import clsx from "clsx";
import AvatarScene from "./AvatarScene"; 

const CARDS = [
  {
    id: "intro",
    color: "bg-black border border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]",
    content: (
      <div className="h-full flex flex-col justify-between p-4 font-mono text-green-500">
        <div className="flex justify-between items-start border-b border-green-900/50 pb-2">
          <Terminal size={18} />
          <span className="text-[10px] uppercase tracking-widest animate-pulse">ID_VERIFIED</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2 text-green-400 text-shadow-sm">Arpit Pandey</h2>
          <p className="text-sm text-green-600/80">ACCESS_LEVEL: SDE_ADMIN</p>
        </div>
        <div className="text-[10px] text-green-700">
           LOC: 12.9716° N, 77.5946° E (BLR)
        </div>
      </div>
    ),
  },
  {
    id: "skills",
    color: "bg-black border border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]",
    content: (
      <div className="h-full flex flex-col justify-between p-4 font-mono text-green-500">
        <div className="flex justify-between items-start border-b border-green-900/50 pb-2">
          <Cpu size={18} />
          <span className="text-[10px] uppercase tracking-widest">SYS_CAPABILITY</span>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-bold leading-tight">INITIALIZING SKILLS...</h3>
          <ul className="space-y-2 text-xs text-green-600">
            <li className="flex items-center gap-2">
              <span className="text-green-400">[OK]</span> Distributed Systems
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400">[OK]</span> Production Engineering
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400">[OK]</span> 3D Interaction Logic
            </li>
          </ul>
        </div>
        <div className="text-[10px] text-green-800">MEM_USAGE: 128MB / OPTIMIZED</div>
      </div>
    ),
  },
  {
    id: "status",
    color: "bg-black border border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]",
    content: (
      <div className="h-full flex flex-col justify-between p-4 font-mono text-green-500">
        <div className="flex justify-between items-start border-b border-green-900/50 pb-2">
          <Shield size={18} />
          <span className="text-[10px] uppercase tracking-widest">CURRENT_STATUS</span>
        </div>
        <div>
          <div className="mb-4">
            <div className="text-[10px] uppercase text-green-800 mb-1">Role Assignment</div>
            <div className="font-bold text-sm text-green-400">Analyst @ Deloitte</div>
            <div className="text-xs text-green-700">Client: Caterpillar</div>
          </div>
          <div>
             <div className="inline-flex items-center gap-2 px-2 py-1 bg-green-900/20 border border-green-500 text-green-400 text-[10px] font-bold">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
              </span>
              OPEN_FOR_WORK
            </div>
          </div>
        </div>
        <div className="text-[10px] text-green-800">READY_TO_DEPLOY</div>
      </div>
    ),
  },
  {
    id: "cta",
    color: "bg-green-500 text-black", 
    isCta: true,
    content: (
      <div className="h-full flex flex-col justify-center items-center text-center p-4 font-mono space-y-4">
        <Database size={32} className="text-black/70" />
        <h3 className="text-xl font-bold uppercase">Access Mainframe</h3>
        <p className="text-black/60 text-xs max-w-[200px]">
          Decrypting project archive...
        </p>
        <div className="flex items-center gap-2 text-xs font-bold border-b border-black pb-1 mt-2">
          ENTER_SYSTEM <ArrowRight size={12} />
        </div>
      </div>
    ),
  },
];

export default function IntroStack() {
  const [cards, setCards] = useState(CARDS);
  // Default to false so returning users don't see a flash of the overlay
  const [isVisible, setIsVisible] = useState(false);
  const [hasCheckedStorage, setHasCheckedStorage] = useState(false);

  useEffect(() => {
    // Check session storage on mount
    const hasSeen = sessionStorage.getItem("hasSeenIntro");
    if (!hasSeen) {
      setIsVisible(true);
    }
    setHasCheckedStorage(true);
    
    if (isVisible) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    // Set flag in session storage so it doesn't show again in this tab
    sessionStorage.setItem("hasSeenIntro", "true");
    document.body.style.overflow = "unset";
  };

  const removeCard = (id: string) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
    if (cards.length <= 1) {
        setTimeout(handleDismiss, 300);
    }
  };

  // Don't render anything until we've checked storage to prevent hydration mismatch
  if (!hasCheckedStorage) return null;
  if (!isVisible) return null;

  const activeCardId = cards.length > 0 ? cards[0].id : "cta";

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm">
      
      {/* Skip Button */}
      <button 
        onClick={handleDismiss}
        className="fixed top-6 right-6 text-xs font-mono uppercase tracking-widest text-green-700 hover:text-green-400 flex items-center gap-2 z-[10000] transition-colors cursor-pointer bg-black/50 px-3 py-1 border border-green-900/50 rounded-full backdrop-blur-md"
      >
        [SKIP_SEQUENCE] <X size={14} />
      </button>

      {/* Decorative Grid */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#002200_1px,transparent_1px),linear-gradient(to_bottom,#002200_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="w-full max-w-4xl px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full max-h-[600px] relative z-10">
        
        {/* LEFT: 3D Voxel Avatar */}
        <div className="order-1 md:order-1 w-full h-[300px] md:h-full flex items-center justify-center relative">
            <AvatarScene activeCardId={activeCardId} />
        </div>

        {/* RIGHT: Card Stack */}
        <div className="order-2 md:order-2 relative w-full h-[400px] perspective-1000 flex items-center justify-center">
          <AnimatePresence>
            {cards.map((card, index) => {
              const isFront = index === 0;
              return (
                <motion.div
                  key={card.id}
                  layoutId={card.id}
                  initial={{ scale: 0.9 + index * 0.04, y: index * -10, z: -index, opacity: 1 - index * 0.15 }}
                  animate={{ scale: 1 - index * 0.04, y: index * -15, z: -index, opacity: 1 - index * 0.15, rotateX: 0 }}
                  exit={{ x: 200, opacity: 0, rotate: 15, transition: { duration: 0.3 } }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_e, info: PanInfo) => {
                    if (info.offset.x > 100 || info.offset.x < -100) {
                      removeCard(card.id);
                    }
                  }}
                  onClick={() => { if (isFront) removeCard(card.id); }}
                  className={clsx(
                    "absolute w-full max-w-[320px] h-[400px] rounded-sm p-1 cursor-grab active:cursor-grabbing",
                    card.color,
                    "origin-bottom"
                  )}
                  style={{ zIndex: cards.length - index }}
                >
                  {card.content}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}