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
    <div className="bg-[#0a0a0a] min-h-screen pb-24">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-[#111] border-b border-white/5">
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
                  <div className="text-3xl bg-[#1a1a1a] p-4 rounded-full h-fit flex-shrink-0 border border-white/5">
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
              <Image src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000" alt="Luxury Bathroom" fill className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]" quality={100} />
            </div>
            <div className="relative h-[400px] w-full">
              <Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2000" alt="Living Space Details" fill className="object-cover rounded-sm brightness-[0.9] contrast-[1.1]" quality={100} />
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
