import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export const metadata = {
  title: "Rooms & Suites | Villa Garbon Safari Hotel",
  description: "Explore our elegantly furnished one-bedroom accommodations.",
};

export default function RoomsPage() {
  return (
    <div className="bg-[#111a08] min-h-screen pb-24">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-[#182210] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our <span className="text-gold italic">Accommodations</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Discover the perfect blend of luxury and homely comfort in our premium one-bedroom apartments.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Main Room Listing */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <RevealOnScroll direction="right" className="space-y-6">
            <div className="relative h-[400px] w-full">
              <Image src="/assets/VG233.png" alt="Luxury Bathroom in Premium Suite at Villa Garbon" fill className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]" quality={100} />
            </div>
            <div className="relative h-[300px] w-full hidden lg:block">
              <Image src="/assets/VG22.png" alt="One-Bedroom Premium Suite Interior" fill className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]" quality={100} />
            </div>
          </RevealOnScroll>
          
          <RevealOnScroll direction="left" className="lg:pl-8">
            <h2 className="text-3xl font-serif font-bold mb-4 text-white">One-Bedroom Premium Suite</h2>
            <p className="text-gold font-semibold uppercase tracking-widest text-sm mb-8">Short & Long Term Stays</p>
            
            <p className="text-gray-300 font-light leading-relaxed mb-6">
              Our 8-room apartment complex offers fully furnished, self-catering one-bedroom suites designed for the modern traveler. Whether you are in Kampala for business or a relaxing vacation, our spaces provide the perfect sanctuary.
            </p>
            <p className="text-gray-300 font-light leading-relaxed mb-8">
              Each suite features an elegant formal dining area, a fully equipped kitchen for your self-catering needs, and a plush bedroom designed for restorative sleep. The pristine bathrooms come equipped with complimentary luxury toiletries, bath sheets, slippers, and feature both a roll-in shower and a separate toilet.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center"><span className="text-gold mr-2">✓</span> Fully Equipped Kitchen</li>
                <li className="flex items-center"><span className="text-gold mr-2">✓</span> Formal Dining Area</li>
                <li className="flex items-center"><span className="text-gold mr-2">✓</span> High-Speed Wi-Fi</li>
              </ul>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center"><span className="text-gold mr-2">✓</span> Premium Toiletries</li>
                <li className="flex items-center"><span className="text-gold mr-2">✓</span> Smart TV</li>
                <li className="flex items-center"><span className="text-gold mr-2">✓</span> Room Service</li>
              </ul>
            </div>
            
            <div className="flex space-x-4">
              <a 
                href="https://wa.me/256777586704?text=Hello%20Villa%20Garbon%2C%20I%20would%20like%20to%20request%20booking%20details%20for%20the%20Premium%20Suite."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-black px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300"
              >
                Book Now
              </a>
              <Link 
                href="/gallery"
                className="border border-white/20 text-white px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:border-gold hover:text-gold transition-all duration-300"
              >
                View Gallery
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
      {/* Additional Features Section */}
      <section className="py-24 bg-[#182210]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealOnScroll direction="right">
              <h2 className="text-3xl font-serif font-bold mb-8 text-white">Homely Comfort</h2>
              <p className="text-gray-300 font-light leading-relaxed text-lg mb-6">
                Our suites are more than just rooms; they are designed to be your home away from home. Every corner is thoughtfully curated to provide a sense of belonging and tranquility.
              </p>
              <p className="text-gray-300 font-light leading-relaxed text-lg mb-10">
                With plush furnishings, warm lighting, and modern decor, you can truly unwind and enjoy the peaceful atmosphere of Ishaka.
              </p>
            </RevealOnScroll>
            <RevealOnScroll direction="left" className="relative h-[450px] w-full">
              <Image
                src="/assets/VG3.jpeg"
                alt="Cozy Living Area at Villa Garbon"
                fill
                className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]"
                quality={100}
              />
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
