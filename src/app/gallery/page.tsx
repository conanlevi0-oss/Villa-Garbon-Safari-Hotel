import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export const metadata = {
  title: "Gallery | Villa Garbon Safari Hotel",
  description: "View photos of our luxury apartments in Kampala.",
};

const images = [
  "/assets/VG9.jpeg",
  "/assets/VG11.jpeg",
  "/assets/VG22.png",
  "/assets/VG233.png",
  "/assets/VG6.jpeg",
  "/assets/VG8.jpeg",
  "/assets/VG5.jpeg",
  "/assets/VG3.jpeg",
];

export default function GalleryPage() {
  return (
    <div className="bg-[#111a08] min-h-screen pb-24">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-[#182210] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our <span className="text-gold italic">Gallery</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Take a visual journey through our elegantly furnished spaces and premium facilities.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <RevealOnScroll key={index} delay={index * 0.1} className="relative h-[350px] group overflow-hidden cursor-pointer">
              <Image 
                src={src} 
                alt={`Gallery Image ${index + 1}`} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-gold border border-gold px-6 py-2 uppercase tracking-widest text-xs font-semibold backdrop-blur-sm bg-black/30">View</span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}
