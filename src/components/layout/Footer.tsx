import Link from "next/link";
import { Phone, MapPin, Clock, Bookmark, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-white tracking-wider mb-6">
              VILLA GARBON <span className="text-gold">SAFARIS HOTEL</span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Modern comfort in Ishaka, elegantly furnished, stay-ready hotel living. Premium stays designed for your ultimate relaxation and convenience.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/rooms" className="text-gray-400 hover:text-gold transition-colors">Suite Experience</Link></li>
              <li><Link href="/experience" className="text-gray-400 hover:text-gold transition-colors">Amenities</Link></li>
              <li><Link href="/gallery" className="text-gray-400 hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link href="/location" className="text-gray-400 hover:text-gold transition-colors">Location & Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400 mb-8">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold" />
                <a href="tel:+256777586704" className="hover:text-white transition-colors">+256 777 586 704</a>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-gold" />
                <span>Kagamba Road, Ishaka</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock size={18} className="text-gold" />
                <span>Open 24 Hours</span>
              </li>
            </ul>
            
            <div className="flex gap-4">
              <button className="p-3 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-all" title="Directions">
                <MapPin size={18} />
              </button>
              <button className="p-3 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-all" title="Save">
                <Bookmark size={18} />
              </button>
              <button className="p-3 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-all" title="Share">
                <Share2 size={18} />
              </button>
              <a href="tel:+256777586704" className="p-3 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-all" title="Call">
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} VILLA GARBON SAFARIS HOTEL. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
