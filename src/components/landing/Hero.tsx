import { motion } from 'motion/react';
import { Phone, MapPin, Clock, ShieldCheck, Zap, AlertTriangle } from 'lucide-react';
import { InquiryForm } from './InquiryForm';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
          alt="Electrician working"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-500 ring-1 ring-inset ring-amber-500/20 mb-6">
              <Zap className="mr-2 h-4 w-4" />
              Emergency Electrician in Mohammadpur
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl text-balance">
              Expert Electrical Repairs & Maintenance You Can <span className="text-amber-500">Trust</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Don't risk your safety with faulty wiring. Our certified electricians in Mohammadpur provide same-day service for residences and businesses. No hidden costs. Guaranteed results.
            </p>
            <div className="mt-10 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-gray-300">
                <ShieldCheck className="h-5 w-5 text-amber-500" />
                <span>Certified & Licensed</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="h-5 w-5 text-amber-500" />
                <span>1-Hour Emergency Response</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <MapPin className="h-5 w-5 text-amber-500" />
                <span>Serving All of Mohammadpur</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl bg-white/5 p-4 backdrop-blur-xl ring-1 ring-white/10"
          >
            <div className="rounded-xl bg-white p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Request a Fast Quote</h3>
              <p className="text-gray-600 mb-6">Get a professional electrician at your doorstep today.</p>
              <InquiryForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
