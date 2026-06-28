import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useData } from '@/context/DataContext';
import { staff } from '@/data/staff';
import Toast from '@/components/Toast';

export default function Contact() {
  const { addEnquiry } = useData();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [toast, setToast] = useState({ show: false, message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would POST to the backend API which then writes to the enquiries table.
    // Here we directly append to the shared DataContext so the admin Follow-up page sees it.
    const newId = addEnquiry({
      enquirerName: form.name,
      studentName: form.name,
      phone: '',                     // not collected in contact form
      alternatePhone: '',
      email: form.email,
      ageGroup: 'College Students',  // default
      course: 'General Enquiry',
      modeOfEnquiry: 'Online',       // marks as coming from the website contact form
      enquiryDate: new Date().toISOString().split('T')[0],
      assignedStaff: staff[0].name,
      followUpDate: (() => {
        const d = new Date();
        d.setDate(d.getDate() + 3);
        return d.toISOString().split('T')[0];
      })(),
      remarks: `Submitted via Contact form — Message: ${form.message}`,
      status: 'open',
    });

    setToast({ show: true, message: `Message sent! (Ref #${newId}) We'll get back to you soon.` });
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Get In Touch</h1>
          <p className="text-gray-500">We'd love to hear from you</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Left: Our Origin */}
          <div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Our Origin</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Shriram Mantri Vidyanidhi Info Tech Academy (SMVITA) was established under the aegis of Usha Shriram Mantri (USM) Charitable Trust with a vision to make quality IT education accessible to all sections of society. Located in the heart of Kandivali, Mumbai, SMVITA has been a beacon of IT education for over two decades.
              </p>
              <p className="text-gray-600 leading-relaxed">
                As an authorized C-DAC ACTS training center, SMVITA conducts a wide range of courses from basic computer literacy for kids aged 3+ to advanced Post Graduate Diploma programs in Computing and Big Data Analytics. Our commitment to excellence has resulted in consistent 100% placement records for our PG-DAC and PG-DBDA programs.
              </p>
            </div>

            {/* Reach us at */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Reach Us At</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-vita-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-vita-red" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Address</p>
                    <p className="text-gray-500 text-sm">Plot No. 15, Sector 3, Vidyanidhi Marg, Charkop, Kandivali (W), Mumbai - 400067, Maharashtra, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-vita-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-vita-red" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Phone</p>
                    <p className="text-gray-500 text-sm">+91 22 2867 5678 / +91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-vita-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-vita-red" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Email</p>
                    <p className="text-gray-500 text-sm">info@smvita.ac.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-vita-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-vita-red" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Office Hours</p>
                    <p className="text-gray-500 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map + Form */}
          <div>
            {/* Map placeholder */}
            <div className="bg-gray-200 rounded-xl h-64 mb-6 flex items-center justify-center border border-gray-300 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-blue-400 to-green-400" />
              <div className="text-center relative">
                <MapPin size={48} className="text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 font-medium text-sm">Google Maps Embed</p>
                <p className="text-gray-400 text-xs">Kandivali (W), Mumbai</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-1">Send us a Message</h2>
              <p className="text-xs text-gray-500 mb-4">
                Your message creates a new enquiry for our counsellors to follow up on.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                    placeholder="Your email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message * <span className="text-gray-400 font-normal">({form.message.length}/500)</span>
                  </label>
                  <textarea
                    required
                    maxLength={500}
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-vita-red hover:bg-vita-red-dark text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
}
