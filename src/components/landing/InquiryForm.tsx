import { useState } from 'react';
import { motion } from 'motion/react';
import { Loader2, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

export function InquiryForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulation of inquiry capture
    const formData = new FormData(e.currentTarget);
    const inquiry = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      issue: formData.get('issue') as string,
      timestamp: new Date().toLocaleString(),
      status: 'New',
      source: 'Hero Form'
    };

    // Store in localStorage for demo
    const existingInquiries = JSON.parse(localStorage.getItem('mpur_customers') || '[]');
    localStorage.setItem('mpur_customers', JSON.stringify([inquiry, ...existingInquiries]));

    console.log('Inquiry captured and stored:', inquiry);

    // TODO: Connect to Firebase/Management System
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="rounded-full bg-green-100 p-3 mb-4"
        >
          <CheckCircle className="h-12 w-12 text-green-600" />
        </motion.div>
        <h4 className="text-xl font-bold text-gray-900">Request Received!</h4>
        <p className="mt-2 text-gray-600">Our team will call you within 15 minutes to confirm details.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-medium text-amber-600 hover:text-amber-500"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm p-3 border"
          placeholder="e.g. Rahim Ahmed"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm p-3 border"
          placeholder="+880 1XXX-XXXXXX"
        />
      </div>
      <div>
        <label htmlFor="issue" className="block text-sm font-medium text-gray-700">What do you need help with?</label>
        <select
          id="issue"
          name="issue"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm p-3 border"
        >
          <option value="">Select an option</option>
          <option value="emergency">Emergency Repair (No Power)</option>
          <option value="fan-light">Fan or Light Installation</option>
          <option value="wiring">Home/Office Re-wiring</option>
          <option value="ac">AC/Geyser Servicing</option>
          <option value="other">Other Issues</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={status === 'loading'}
        className={cn(
          "flex w-full justify-center rounded-md border border-transparent bg-amber-600 py-3 px-4 text-sm font-bold text-white shadow-sm hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition-all",
          status === 'loading' && "opacity-70 cursor-not-allowed"
        )}
      >
        {status === 'loading' ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          "Get My Free Quote"
        )}
      </button>
      <p className="text-center text-xs text-gray-500 mt-4">
        Your data is secure. No spam, only solutions.
      </p>
    </form>
  );
}
