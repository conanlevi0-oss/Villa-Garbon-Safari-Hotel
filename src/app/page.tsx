import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { MapPin, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/VG9.jpeg"
            alt="VILLA GARBON SAFARIS HOTEL Exterior View"
            fill
            className="object-cover opacity-70 brightness-[0.85] contrast-[1.05]"
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1208]/70 via-[#0d1208]/40 to-[#111a08]" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <RevealOnScroll delay={0.2} direction="up">
            <h2 className="text-gold tracking-[0.3em] uppercase text-sm font-semibold mb-6 flex items-center justify-center gap-2">
              Welcome to VILLA GARBON SAFARIS HOTEL
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.4} direction="up">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Modern Comfort in <br/>
              <span className="italic font-light">Ishaka</span>
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.6} direction="up">
            <p className="text-lg md:text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
              Elegantly furnished, stay-ready hotel living designed to offer the perfect blend of comfort, style, and convenience.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.8} direction="up">
            <div className="bg-white/5 border border-white/10 backdrop-blur-sm p-4 rounded-sm inline-flex items-center gap-6 mb-10 text-xs uppercase tracking-widest text-gray-400">
              <div className="flex flex-col items-start gap-1">
                <span className="text-gold font-bold">Check-In</span>
                <span>Sat, 2 May</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex flex-col items-start gap-1">
                <span className="text-gold font-bold">Check-Out</span>
                <span>Sun, 3 May</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex flex-col items-start gap-1">
                <span className="text-gold font-bold">Guests</span>
                <span>2 Persons</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                href="/rooms"
                className="bg-gold text-black px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300 w-full sm:w-auto"
              >
                Check Availability
              </Link>
              <a 
                href="https://wa.me/256777586704?text=Hello%20Villa%20Garbon%2C%20I%20would%20like%20to%20request%20booking%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gold text-gold px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-gold hover:text-black transition-all duration-300 w-full sm:w-auto"
              >
                Compare Prices
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 bg-[#111a08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealOnScroll direction="right">
              <div className="relative h-[600px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=2000"
                  alt="Luxurious living space"
                  fill
                  className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]"
                  quality={100}
                />
                <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-gold -z-10 hidden md:block"></div>
              </div>
            </RevealOnScroll>
            
            <div>
              <RevealOnScroll delay={0.2}>
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">More Than a Stay — <span className="text-gold italic font-light">An Experience</span></h2>
                <div className="w-20 h-1 bg-gold mb-8"></div>
                <p className="text-gray-300 mb-6 leading-relaxed text-lg font-light">
                  To enjoy your vacation, stay at the premium VILLA GARBON SAFARIS HOTEL in Ishaka. Our hotel living spaces offer the perfect blend of comfort, style, and convenience.
                </p>
                <p className="text-gray-300 mb-10 leading-relaxed text-lg font-light">
                  Visitors will enjoy the comfort of a pristine bathroom with complimentary toiletries, bath sheets, and slippers, featuring both a roll-in shower and a separate toilet. Every detail has been thoughtfully designed for convenience.
                </p>
                <Link 
                  href="/experience"
                  className="inline-flex items-center text-gold font-semibold uppercase tracking-widest hover:text-white transition-colors group"
                >
                  Discover Amenities 
                  <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Rooms Promo */}
      <section className="py-24 bg-[#182210]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h2 className="text-gold tracking-[0.3em] uppercase text-sm font-semibold mb-4">Premium Stays</h2>
            <h3 className="text-4xl font-serif font-bold text-white mb-16">The Suite Experience</h3>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RevealOnScroll delay={0.2} className="relative h-[400px] group overflow-hidden">
              <Image src="/assets/VG11.jpeg" alt="Poolside Relaxation at Villa Garbon" fill className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.9]" quality={100} />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
              <div className="absolute bottom-8 left-8 text-left">
                <h4 className="text-2xl font-serif text-white mb-2">Poolside Retreat</h4>
                <p className="text-gray-300 mb-4">Unwind by the crystal-clear pool.</p>
                <Link href="/rooms" className="text-gold uppercase tracking-wider text-sm font-semibold hover:text-white">View Details →</Link>
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={0.4} className="relative h-[400px] group overflow-hidden">
              <Image src="/assets/VG3.jpeg" alt="Cozy Living Space at Villa Garbon" fill className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.9]" quality={100} />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
              <div className="absolute bottom-8 left-8 text-left">
                <h4 className="text-2xl font-serif text-white mb-2">Homely Comfort</h4>
                <p className="text-gray-300 mb-4">Elegantly designed for your relaxation.</p>
                <Link href="/rooms" className="text-gold uppercase tracking-wider text-sm font-semibold hover:text-white">View Details →</Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Scenic Grounds Section — VG8 */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <Image
          src="/assets/VG8.jpeg"
          alt="Lush tropical grounds surrounding Villa Garbon Safaris Hotel"
          fill
          className="object-cover brightness-[0.75]"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111a08]/80 via-transparent to-transparent" />
        <div className="absolute bottom-10 left-0 right-0 text-center px-4">
          <RevealOnScroll direction="up">
            <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-3">Our Grounds</p>
            <h2 className="text-4xl md:text-5xl font-serif text-white font-bold">Surrounded by <span className="italic font-light">Nature</span></h2>
            <p className="text-gray-300 mt-4 max-w-lg mx-auto text-lg font-light">Verdant landscapes and fresh air — a true retreat from the city.</p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-[#111a08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h2 className="text-gold tracking-[0.3em] uppercase text-sm font-semibold mb-4">What Our Guests Say</h2>
            <div className="flex items-center justify-center gap-2 mb-6 text-2xl font-serif">
              <span className="text-white">5.0</span>
              <div className="flex text-yellow-400">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="text-gray-500 text-sm italic">(1 Google review)</span>
            </div>
            <h3 className="text-4xl font-serif font-bold text-white mb-16">Guest Reviews</h3>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-2xl mx-auto">
            <RevealOnScroll className="bg-[#182210] p-8 rounded-sm border border-white/5 text-left italic font-light text-gray-300">
              "An exceptional stay at Villa Garbon Safaris Hotel. The attention to detail and the quality of the furnishings made it feel like a true home away from home. The service in Ishaka is unmatched!"
              <div className="mt-6 font-serif not-italic font-bold text-gold flex items-center justify-between">
                <span>— Satisfied Guest</span>
                <span className="text-xs text-gray-500 italic">Google Verified Review</span>
              </div>
            </RevealOnScroll>
          </div>
          
          <div className="mt-12">
            <button className="text-gold uppercase tracking-widest text-xs font-semibold hover:text-white transition-colors">
              View All Reviews →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
