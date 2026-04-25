import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Download, Check, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

export function SafetyGuideSection() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const email = (e.target as any).elements[0].value;
    const customer = {
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      phone: '',
      email: email,
      issue: 'Checklist Download',
      timestamp: new Date().toLocaleString(),
      status: 'New',
      source: 'Safety Guide'
    };

    const existingCustomers = JSON.parse(localStorage.getItem('mpur_customers') || '[]');
    localStorage.setItem('mpur_customers', JSON.stringify([customer, ...existingCustomers]));

    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
    }, 1500);
  };

  return (
    <section className="py-24 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl ring-1 ring-black/5">
          <div className="flex flex-col lg:flex-row">
            {/* Visual Part */}
            <div className="lg:w-1/2 p-12 bg-amber-600 flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <motion.div
                initial={{ rotate: -5, scale: 0.9 }}
                animate={{ rotate: 2, scale: 1 }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                className="relative z-10 w-64 h-80 bg-white rounded-lg shadow-2xl flex flex-col p-6 border-4 border-amber-400"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-8 bg-amber-100 rounded-full flex items-center justify-center">
                    <BookOpen className="h-4 w-4 text-amber-600" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Free Guide</span>
                </div>
                <h4 className="text-xl font-black text-gray-900 leading-tight">15-Point Home Safety Checklist</h4>
                <div className="mt-4 flex-1 space-y-2">
                  <div className="h-2 w-full bg-gray-100 rounded"></div>
                  <div className="h-2 w-3/4 bg-gray-100 rounded"></div>
                  <div className="h-2 w-full bg-gray-100 rounded"></div>
                  <div className="h-2 w-1/2 bg-gray-100 rounded"></div>
                </div>
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="text-[8px] font-medium text-gray-500">Electricity Board Certified</span>
                  <div className="h-6 w-6 bg-amber-600 rounded-full flex items-center justify-center">
                    <Download className="h-3 w-3 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Content Part */}
            <div className="lg:w-1/2 p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-amber-600 font-bold mb-4">
                <Sparkles className="h-5 w-5" />
                <span>LIMITED TIME OFFER</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Keep Your Family Safe From Electrical Fires.
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Most electrical fires in Bangladesh are caused by simple maintenance gaps. Download our <b>professional safety checklist</b> and 10 expert tips to lower your monthly electric bill.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Spot hidden wiring hazards before they ignite",
                  "Why your circuit breakers might not trip when they should",
                  "3 simple tricks to reduce wall-damp risk to sockets",
                  "Bonus: 10% Discount code for your next service"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-1 h-5 w-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              {!isSubscribed ? (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    className="flex-1 rounded-xl border-gray-200 border p-4 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-amber-600 text-white font-bold py-4 px-8 rounded-xl hover:bg-amber-700 transition-all flex items-center justify-center gap-2"
                  >
                    {isLoading ? "Saving..." : "Send Me The Guide"}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-4"
                >
                  <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Download className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-green-900">Check your inbox!</p>
                    <p className="text-green-700 text-sm">We've sent the safety guide to your email.</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
