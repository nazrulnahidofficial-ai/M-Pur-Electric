import { Navbar } from '../components/layout/Navbar';
import { Target, Magnet, Database, Mail, BarChart, CheckCircle, Lightbulb } from 'lucide-react';

export default function StrategyReport() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-gray-900 mb-4">Customer Growth Strategy Report</h1>
          <p className="text-xl text-gray-600">Implemented for: Mohammadpur Electrician</p>
        </div>

        <div className="space-y-12">
          <section className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Target className="h-6 w-6 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold">1. Target Audience & Pain Points</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              <b>Audience:</b> Residents of Mohammadpur (residential) and local shop owners (commercial) in high-density areas like Block F, Iqbal Road, and Salimullah Road.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-xl border border-slate-200">
                <h4 className="font-bold text-amber-700 text-sm uppercase mb-2">Primary Pain Point</h4>
                <p className="text-sm text-gray-600">Fear of electrical fires due to ageing wiring and high humidity (common in Dhaka buildings).</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-slate-200">
                <h4 className="font-bold text-amber-700 text-sm uppercase mb-2">Secondary Pain Point</h4>
                <p className="text-sm text-gray-600">Lack of transparent pricing and unreliable response times from uncertified local 'mistris'.</p>
              </div>
            </div>
          </section>

          <section className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Magnet className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold">2. Safety Guide (Opt-in)</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Designed a <b>\"15-Point Home Electrical Safety Checklist\"</b>. This offer is high-value because it addresses the safety anxiety of the target audience with no initial cost.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Professional 3D eBook mockup for visual appeal</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Immediate value (safety check) vs future value (hiring)</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Includes a 10% discount coupon to drive the first service call</li>
            </ul>
          </section>

          <section className="bg-amber-50 p-8 rounded-3xl border border-amber-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Database className="h-6 w-6 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold">3. Customer & Inquiry Tracking</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Integrated a custom <b>Inquiry Management Dashboard</b> to centralize all incoming inquiries.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-xl text-center">
                <p className="text-2xl font-black text-gray-900">12m</p>
                <p className="text-xs text-gray-500 uppercase">Avg Response Time</p>
              </div>
              <div className="p-4 bg-white rounded-xl text-center">
                <p className="text-2xl font-black text-gray-900">26%</p>
                <p className="text-xs text-gray-500 uppercase">LP Conversion Rate</p>
              </div>
              <div className="p-4 bg-white rounded-xl text-center">
                <p className="text-2xl font-black text-gray-900">482</p>
                <p className="text-xs text-gray-500 uppercase">Total Inquiries Captured</p>
              </div>
            </div>
          </section>

          <section className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Mail className="h-6 w-6 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold">4. Email Automation & Autoresponder</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Implemented a 3-step automated sequence:
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="font-bold text-purple-600">Immediate</div>
                <div className="text-gray-600">Welcome email with the Safety Checklist PDF download link.</div>
              </div>
              <div className="flex gap-4">
                <div className="font-bold text-purple-600">24 Hours</div>
                <div className="text-gray-600">Follow-up asking if any hazards were found + First-order discount activation.</div>
              </div>
              <div className="flex gap-4">
                <div className="font-bold text-purple-600">7 Days</div>
                <div className="text-gray-600">Educational tips on maintaining ceiling fans and AC units for longevity.</div>
              </div>
            </div>
          </section>

          <div className="border-t border-gray-100 pt-12 text-center">
            <div className="inline-flex p-4 rounded-2xl bg-amber-600 text-white gap-4 items-center">
              <Lightbulb className="h-6 w-6" />
              <p className="font-bold">Next Step: Scale via Local Facebook Group Marketing</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
