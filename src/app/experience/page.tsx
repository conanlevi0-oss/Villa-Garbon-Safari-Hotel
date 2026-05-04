import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export const metadata = {
  title: "Experience | Villa Garbon Safari Hotel",
  description: "Discover the premium amenities and experiences we offer.",
};

const amenities = [
  {
    title: "Self-Catering Kitchens",
    description: "Fully equipped with modern appliances, our kitchens offer everything you need to prepare your own meals in style and comfort.",
    icon: "🍽️"
  },
  {
    title: "Pristine Bathrooms",
    description: "Featuring both a roll-in shower and separate toilet, stocked with complimentary luxury toiletries, bath sheets, and plush slippers.",
    icon: "🚿"
  },
  {
    title: "Nearby Golf Club",
    description: "Stay active and enjoy the outdoors with exclusive access to a nearby premier golf club.",
    icon: "⛳"
  },
  {
    title: "24/7 Security & Service",
    description: "Your peace of mind is our priority, with round-the-clock security and dedicated staff ready to assist you at any time.",
    icon: "🛡️"
  }
];

export default function ExperiencePage() {
  return (
    <div className="bg-[#111a08] min-h-screen pb-24">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-[#182210] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">The <span className="text-gold italic">Experience</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Beyond just a place to stay, we offer a curated lifestyle experience defined by comfort, convenience, and luxury.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <RevealOnScroll direction="right" className="flex flex-col justify-center">
            <h2 className="text-3xl font-serif font-bold mb-8 text-white">Premium Amenities</h2>
            <div className="space-y-10">
              {amenities.map((amenity, index) => (
                <div key={index} className="flex gap-6">
                  <div className="text-3xl bg-[#1c2e0e] p-4 rounded-full h-fit flex-shrink-0 border border-white/5">
                    {amenity.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{amenity.title}</h3>
                    <p className="text-gray-400 font-light leading-relaxed">{amenity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
          
          <RevealOnScroll direction="left" className="space-y-8">
            <div className="relative h-[400px] w-full">
              <Image src="/assets/VG233.png" alt="Premium Bathroom at Villa Garbon Safaris Hotel" fill className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]" quality={100} />
            </div>
            <div className="relative h-[400px] w-full">
              <Image src="/assets/VG6.jpeg" alt="Natural Waterfall surroundings near Villa Garbon" fill className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]" quality={100} />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Waterfall Section */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <Image
          src="/assets/VG6.jpeg"
          alt="Breathtaking waterfall near Villa Garbon Safaris Hotel"
          fill
          className="object-cover brightness-[0.7]"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1208]/80 via-[#0d1208]/40 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll direction="right">
              <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">Nature & Adventure</p>
              <h2 className="text-4xl md:text-6xl font-serif text-white font-bold leading-tight mb-6">
                Discover the <br /><span className="italic font-light">Waterfall</span>
              </h2>
              <p className="text-gray-300 text-lg font-light max-w-md leading-relaxed">
                Just moments from the hotel, immerse yourself in the awe-inspiring beauty of a natural waterfall — a pristine escape into Uganda&apos;s wild heart.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Sauna Section */}
      <section className="py-24 bg-[#182210]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealOnScroll direction="right" className="relative h-[500px] w-full">
              <Image
                src="/assets/VG7.jpeg"
                alt="Luxury Sauna at Villa Garbon Safaris Hotel"
                fill
                className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]"
                quality={100}
              />
              <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-gold -z-10 hidden md:block"></div>
            </RevealOnScroll>

            <RevealOnScroll direction="left">
              <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">Wellness & Relaxation</p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
                Unwind in Our <span className="text-gold italic font-light">Sauna</span>
              </h2>
              <div className="w-16 h-1 bg-gold mb-8"></div>
              <p className="text-gray-300 font-light leading-relaxed text-lg mb-6">
                Step into our premium sauna and let the soothing warmth melt away every tension. Designed for the discerning traveler, our sauna experience combines therapeutic heat with an atmosphere of total tranquility.
              </p>
              <p className="text-gray-300 font-light leading-relaxed text-lg mb-10">
                Whether you seek deep muscle relaxation after a long journey or simply a quiet retreat, our sauna is the perfect sanctuary to restore body and mind.
              </p>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center"><span className="text-gold mr-3">✓</span> Traditional dry heat sauna</li>
                <li className="flex items-center"><span className="text-gold mr-3">✓</span> Private sessions available</li>
                <li className="flex items-center"><span className="text-gold mr-3">✓</span> Towels & refreshments provided</li>
                <li className="flex items-center"><span className="text-gold mr-3">✓</span> Open daily for hotel guests</li>
              </ul>
            </RevealOnScroll>
          </div>
        </div>
      </section>
      {/* Dining Section */}
      <section className="py-24 bg-[#111a08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <RevealOnScroll delay={0.2}>
                <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">Culinary Delight</p>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
                  Fine <span className="text-gold italic font-light">Dining</span>
                </h2>
                <div className="w-16 h-1 bg-gold mb-8"></div>
                <p className="text-gray-300 font-light leading-relaxed text-lg mb-6">
                  Experience the art of fine dining in our elegantly appointed spaces. Whether you choose to cook in your fully-equipped kitchen or enjoy a catered meal, we provide the perfect setting for every culinary occasion.
                </p>
                <p className="text-gray-300 font-light leading-relaxed text-lg mb-10">
                  Our dining areas are designed to blend luxury with a sense of home, creating an atmosphere where every meal becomes a celebration of taste and style.
                </p>
              </RevealOnScroll>
            </div>
            <RevealOnScroll direction="left">
              <div className="relative h-[500px] w-full">
                <Image
                  src="/assets/VG5.jpeg"
                  alt="Elegant Dining Area at Villa Garbon"
                  fill
                  className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]"
                  quality={100}
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
