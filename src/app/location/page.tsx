import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Location & Contact | VILLA GARBON SAFARIS HOTEL",
  description: "Find us in Ishaka and get in touch to book your stay.",
};

export default function LocationPage() {
  return (
    <div className="bg-[#111a08] min-h-screen pb-24">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-[#182210] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Location & <span className="text-gold italic">Contact</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              We are conveniently located in the heart of Ishaka. Reach out to us to secure your premium stay.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <RevealOnScroll direction="right">
            <h2 className="text-3xl font-serif font-bold mb-8 text-white">Get in Touch</h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="bg-gold/10 p-3 rounded-full text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">Address</h3>
                  <p className="text-gray-400">Kagamba Road, Ishaka<br />Uganda</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-gold/10 p-3 rounded-full text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">Phone</h3>
                  <a href="tel:+256777586704" className="text-gray-400 hover:text-gold transition-colors block mb-1">+256 777 586 704</a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-gold/10 p-3 rounded-full text-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">Email</h3>
                  <a href="mailto:info@villagarbon.com" className="text-gray-400 hover:text-gold transition-colors">info@villagarbon.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-gold/10 p-3 rounded-full text-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">Hours</h3>
                  <p className="text-gray-400">Open 24 Hours, 7 Days a week</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://wa.me/256777586704?text=Hello%20Villa%20Garbon%2C%20I%20would%20like%20to%20inquire%20about%20availability%20and%20booking."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-black px-10 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              Book Now via WhatsApp
            </a>
          </RevealOnScroll>
          
          {/* Map Placeholder */}
          <RevealOnScroll direction="left" className="h-full min-h-[400px]">
            <div className="w-full h-full bg-[#182210] border border-white/10 flex flex-col items-center justify-center p-8 text-center rounded-sm">
              <MapPin size={48} className="text-gold mb-6 opacity-50" />
              <h3 className="text-2xl font-serif text-white mb-4">Interactive Map</h3>
              <p className="text-gray-400 max-w-md">
                Map integration would be placed here. VILLA GARBON SAFARIS HOTEL is situated along Kagamba Road in Ishaka, offering premium accommodation in the heart of the region.
              </p>
              <button className="mt-8 border border-gold text-gold px-6 py-2 uppercase tracking-widest text-xs font-semibold hover:bg-gold hover:text-black transition-colors">
                Get Directions
              </button>
            </div>
          </RevealOnScroll>
          
        </div>
      </section>
    </div>
  );
}
