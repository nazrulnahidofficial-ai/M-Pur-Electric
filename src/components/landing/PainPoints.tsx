import { AlertTriangle, Clock, ShieldAlert, ZapOff } from 'lucide-react';
import { motion } from 'motion/react';

const painPoints = [
  {
    title: "Unexpected Power Failures",
    description: "In the middle of work or night, sudden outages due to poor wiring can be frustrating and costly.",
    icon: ZapOff,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "Poor Quality Workmanship",
    description: "Hiring uncertified local 'handymen' often leads to recurring issues and even dangerous fire hazards.",
    icon: ShieldAlert,
    color: "bg-orange-50 text-orange-600"
  },
  {
    title: "Hidden & Sky-High Costs",
    description: "Some electricians charge arbitrary rates without explaining where the money goes.",
    icon: AlertTriangle,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Long Waiting Times",
    description: "When you have an electrical emergency, waiting for days is not an option.",
    icon: Clock,
    color: "bg-blue-50 text-blue-600"
  }
];

export function PainPoints() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Electrical Problems Can't Wait. Neither Should You.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            We understand the specific challenges homeowners and shop owners in Mohammadpur face every day.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 rounded-2xl border border-gray-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-xl ${point.color} mb-6`}>
                <point.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{point.title}</h3>
              <p className="text-gray-600 leading-relaxed">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
