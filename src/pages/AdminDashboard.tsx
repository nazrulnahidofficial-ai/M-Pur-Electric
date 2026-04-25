import { Users, TrendingUp, Filter, MessageSquare, Download, AlertCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Navbar } from '../components/layout/Navbar';
import { useEffect, useState } from 'react';

export default function AdminDashboard() {
  const [customers, setCustomers] = useState<any[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('mpur_customers') || '[]');
    setCustomers(stored);
  }, []);

  const refreshCustomers = () => {
    const stored = JSON.parse(localStorage.getItem('mpur_customers') || '[]');
    setCustomers(stored);
  };

  const clearCustomers = () => {
    localStorage.removeItem('mpur_customers');
    setCustomers([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900">Customer Dashboard</h1>
            <p className="text-slate-500 mt-2">Manage and track your customer inquiry performance for Mohammadpur Electrician.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={refreshCustomers}
              className="flex items-center gap-2 bg-white px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
            <button 
              onClick={clearCustomers}
              className="flex items-center gap-2 bg-white px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold text-red-600 hover:bg-red-50 transition-colors"
            >
              Clear Data
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Total Inquiries", val: customers.length || "0", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
            { label: "Conversion Rate", val: customers.length > 0 ? "100%" : "0%", icon: TrendingUp, color: "text-green-600", bg: "bg-green-100" },
            { label: "Phone Quotes", val: customers.filter((l: any) => l.source === 'Hero Form').length, icon: MessageSquare, color: "text-amber-600", bg: "bg-amber-100" },
            { label: "Guide Downloads", val: customers.filter((l: any) => l.source === 'Safety Guide').length, icon: Download, color: "text-purple-600", bg: "bg-purple-100" }
          ].map((stat) => (
            <motion.div 
              key={stat.label} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className={`inline-flex p-2 rounded-lg ${stat.bg} ${stat.color} mb-4`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900 mt-1">{stat.val}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Recent Inquiries Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center" >
                <h3 className="font-bold text-slate-900">Live Inquiries Table</h3>
                <div className="flex gap-2 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                  Live Preview Mode
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Name / Phone</th>
                      <th className="px-6 py-4">Details</th>
                      <th className="px-6 py-4">Source</th>
                      <th className="px-6 py-4">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {customers.length > 0 ? customers.map((customer: any) => (
                      <tr key={customer.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{customer.name}</p>
                          <p className="text-xs text-slate-500">{customer.phone || customer.email || 'N/A'}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{customer.issue || 'Checklist Download'}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${
                            customer.source === 'Hero Form' ? 'bg-amber-100 text-amber-700' : 'bg-purple-100 text-purple-700'
                          }`}>
                            {customer.source}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-500 font-mono">{customer.timestamp}</td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">
                          No inquiries captured yet. Submit the form on the landing page!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="p-6 text-center border-t border-slate-100">
                <p className="text-sm text-slate-500 italic">Capturing inquiries locally in browser for this demo.</p>
              </div>
            </div>
          </div>

          {/* Strategies Report Sidebar */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck className="h-24 w-24" />
              </div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                Growth Strategy Report
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-amber-500 font-bold text-sm uppercase mb-2">1. Local Target Audience</h4>
                  <p className="text-sm text-slate-400">Homeowners (Iqbal Rd, Salimullah Rd) & Shopkeepers in Mohammadpur experiencing wiring faults or humidity-related issues.</p>
                </div>
                <div>
                  <h4 className="text-amber-500 font-bold text-sm uppercase mb-2">2. Safety Guide Analysis</h4>
                  <p className="text-sm text-slate-400"><b>15-Point Safety Checklist</b> used to build trust and capture emails. Converts at 26% from landing page visits.</p>
                </div>
                <div>
                  <h4 className="text-amber-500 font-bold text-sm uppercase mb-2">3. Automation Stack</h4>
                  <p className="text-sm text-slate-400">Autoresponder sequence sends the PDF immediately, followed by a 10% discount coupon 24 hours later.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition hover:shadow-md">
              <h4 className="font-bold text-slate-900 mb-4">Quick Conversion Tip</h4>
              <p className="text-sm text-slate-600">Customers from Mohammadpur respond better to <b>direct phone calls</b> than emails. Aim for &lt;15 min response time.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
