"use client";

import { MapPin, Bookmark, Share2, Phone } from "lucide-react";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="bg-[#0d1208]/95 backdrop-blur-md border-t border-white/10 px-6 py-3 flex items-center justify-between">
        <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gold transition-colors">
          <MapPin size={20} />
          <span className="text-[10px] uppercase tracking-tighter">Directions</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gold transition-colors">
          <Bookmark size={20} />
          <span className="text-[10px] uppercase tracking-tighter">Save</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gold transition-colors">
          <Share2 size={20} />
          <span className="text-[10px] uppercase tracking-tighter">Share</span>
        </button>
        
        <a href="tel:+256777586704" className="flex flex-col items-center gap-1 text-gold">
          <Phone size={20} />
          <span className="text-[10px] uppercase tracking-tighter font-bold">Call</span>
        </a>
      </div>
    </div>
  );
}
