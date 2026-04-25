import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/landing/Hero';
import { PainPoints } from '../components/landing/PainPoints';
import { SafetyGuideSection } from '../components/landing/SafetyGuideSection';
import { ShieldCheck, Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <section className="bg-slate-50 py-12 border-y border-slate-200">
          <div className="container mx-auto px-4 overflow-hidden">
            <div className="flex items-center justify-center gap-12 text-gray-400 grayscale opacity-50 flex-wrap">
              <span className="font-bold text-lg uppercase tracking-widest">Dhaka Electric Supply</span>
              <span className="font-bold text-lg uppercase tracking-widest">Building Safety Board</span>
              <span className="font-bold text-lg uppercase tracking-widest">Mohammadpur Residents Assoc.</span>
            </div>
          </div>
        </section>
        <PainPoints />
        <SafetyGuideSection />
        
        {/* Testimonials */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-16">What Mohammadpur Residents Say</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "S.M. Rahman", loc: "Iqbal Road", text: "Fastest electrician I've ever hired. They were at my door in 30 minutes for a short circuit emergency." },
                { name: "Fatima Begum", loc: "Adabor", text: "Professional and clean. They explained exactly what was wrong with my geyser and gave a fair price beforehand." },
                { name: "Asif Zaman", loc: "Salimullah Road", text: "The safety checklist was eye-opening. I found two open wires in my balcony that could have been dangerous." }
              ].map((test, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <p className="text-gray-600 italic mb-6">"{test.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                      {test.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{test.name}</p>
                      <p className="text-xs text-gray-500">{test.loc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 text-2xl font-black text-amber-500 mb-6">
                <ShieldCheck className="h-8 w-8" />
                <span>M-PUR ELECTRICIAN</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-6">
                Your local partner for safe, reliable, and professional electrical services in Mohammadpur, Dhaka. Since 2018.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-amber-500 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-amber-500 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 underline decoration-amber-500 underline-offset-8">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-amber-500">Home</a></li>
                <li><a href="#" className="hover:text-amber-500">Services</a></li>
                <li><a href="#" className="hover:text-amber-500">Safety Guide</a></li>
                <li><a href="/admin" className="hover:text-amber-500">Admin Dashboard</a></li>
                <li><a href="/strategy" className="hover:text-amber-500">Growth Strategy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 underline decoration-amber-500 underline-offset-8">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-amber-500" />
                  <span>+880 1712-345678</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-amber-500" />
                  <span>help@mohammadpurelectrician.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-amber-500 mt-1" />
                  <span>Block F, Mohammadpur, Dhaka 1207</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/5 text-center text-gray-500 text-xs">
            © 2026 Mohammadpur Electrician. All rights reserved. Registered Trade License: #MP-2024-X1
          </div>
        </div>
      </footer>
    </div>
  );
}
