import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle, XCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: ''
  });
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        access_key: '308f88f9-7a5a-4906-9f52-0f85a3d2bc02', // Replace with actual Web3Forms key
        subject: 'New Contact Form Submission',
        name: formData.name,
        email: formData.email,
        company: formData.company,
        message: formData.message
      })
    });

    const data = await res.json();

    if (data.success) {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '',
        message: ''
      });
    } else {
      setStatus('error');
    }

    setTimeout(() => setStatus(null), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      details: 'daniel@astruxe.com',
      link: 'mailto:daniel@astruxe.com'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email',
      details: 'markus@astruxe.com',
      link: 'mailto:markus@astruxe.com'
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-20">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-br from-black via-red-900 to-black text-red-500 relative">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10 pt-20">
          <motion.h1 {...fadeInUp} className="text-6xl font-bold mb-8">
            LET'S DOMINATE
          </motion.h1>
          <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-2xl text-red-300 leading-relaxed font-semibold">
            Ready to <span className="text-red-500">elevate your brand</span> through strategic influencer partnerships?
            Get in touch and let's discuss how we can drive <span className="text-red-400">explosive results</span>.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Contact Form */}
            <motion.div {...fadeInUp} className="relative overflow-hidden">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-3xl transform rotate-1" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)' }}></div>
              <div className="bg-red-500 p-12 rounded-3xl relative z-10 hover:bg-red-400 transition-all duration-500">
                <h2 className="text-5xl font-bold mb-10 text-black">START CAMPAIGN</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-lg font-bold text-black mb-3">NAME *</label>
                      <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className="w-full px-6 py-4 bg-black text-red-500 border-2 border-black rounded-2xl font-semibold" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-lg font-bold text-black mb-3">EMAIL *</label>
                      <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-6 py-4 bg-black text-red-500 border-2 border-black rounded-2xl font-semibold" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-lg font-bold text-black mb-3">COMPANY *</label>
                      <input type="text" id="company" name="company" required value={formData.company} onChange={handleChange} className="w-full px-6 py-4 bg-black text-red-500 border-2 border-black rounded-2xl font-semibold" />
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-lg font-bold text-black mb-3"></label>
                      {/* Budget field can be added here if needed */}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-lg font-bold text-black mb-3">PROJECT DETAILS *</label>
                    <textarea id="message" name="message" required rows={6} value={formData.message} onChange={handleChange} className="w-full px-6 py-4 bg-black text-red-500 border-2 border-black rounded-2xl font-semibold resize-none" />
                  </div>

                  <button type="submit" className="w-full bg-black text-red-500 py-6 px-8 rounded-2xl font-black text-xl hover:bg-red-900 transition-all flex items-center justify-center group border-2 border-black hover:border-red-500">
                    SEND MESSAGE
                    <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </button>
                </form>
                {/* Animated Message */}
                <AnimatePresence>
                  {status && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 30 }}
                      transition={{ duration: 0.5 }}
                      className={`fixed left-1/2 -translate-x-1/2 top-24 z-50 px-8 py-5 rounded-2xl shadow-lg font-bold text-xl flex items-center
                        ${status === 'success' ? 'bg-black text-red-500 border-2 border-red-500' : 'bg-black text-red-300 border-2 border-red-900'}`}
                    >
                      {status === 'success' ? (
                        <>
                          <CheckCircle className="mr-3 text-red-500" size={28} />
                          Message sent! We'll be in touch soon.
                        </>
                      ) : (
                        <>
                          <XCircle className="mr-3 text-red-300" size={28} />
                          Could not send message. Please try again or email us directly.
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="relative overflow-hidden">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-red-500/20 rounded-3xl transform -rotate-1" style={{ clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)' }}></div>
              <div className="bg-red-600 p-12 rounded-3xl relative z-10 hover:bg-red-500 transition-all duration-500">
                <h2 className="text-5xl font-bold mb-10 text-black">GET IN TOUCH</h2>
                <p className="text-xl text-black mb-12 leading-relaxed font-semibold">
                  Whether you're launching your first campaign or scaling existing efforts,
                  our team is here to help you <span className="font-bold">dominate</span>.
                </p>

                <div className="space-y-10">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-6 group">
                      <div className="text-black mt-1 group-hover:scale-110 transition-transform">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-2 text-black">{info.title}</h3>
                        <a href={info.link} className="text-black hover:text-red-900 transition-colors font-semibold text-lg">
                          {info.details}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Business Hours */}
                <div className="mt-16 p-8 bg-black rounded-2xl border-2 border-red-500/30">
                  <h3 className="font-bold text-xl mb-6 text-red-500">BUSINESS HOURS</h3>
                  <div className="space-y-3 text-red-300 font-semibold">
                    <p>MON - FRI: 9:00 AM - 6:00 PM EST</p>
                    <p>SAT: 10:00 AM - 2:00 PM EST</p>
                    <p>SUN: CLOSED</p>
                  </div>
                </div>

                {/* Response Time */}
                <div className="mt-8 p-8 bg-black rounded-2xl border-2 border-red-500">
                  <h3 className="font-bold text-xl mb-4 text-red-500">QUICK RESPONSE</h3>
                  <p className="text-red-300 font-semibold">
                    We respond within <span className="text-red-500 font-bold">24 hours</span>.
                    
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contact;
