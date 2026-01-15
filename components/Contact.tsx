import React from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="pt-[164px] pb-32 bg-slate-50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl p-8 md:p-16 border border-slate-200 shadow-2xl shadow-green-900/5 relative overflow-hidden"
        >

          {/* Decorative Glow */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-0 right-0 w-64 h-64 bg-green-100 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"
          ></motion.div>

          <div className="text-center mb-12 relative z-10">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-8 uppercase tracking-tight leading-tight">Get in Touch</h2>
            <p className="text-slate-500">Ready to electrify your business? We are here to help.</p>
          </div>

          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-slate-600 ml-1">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all placeholder:text-slate-400"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-600 ml-1">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all placeholder:text-slate-400"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-600 ml-1">Message</label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all resize-none placeholder:text-slate-400"
                placeholder="Tell us about your project needs..."
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="w-full bg-slate-900 text-white font-bold text-lg py-4 rounded-xl hover:bg-green-600 transition-all shadow-lg flex justify-center items-center gap-2 group"
            >
              Send Message
              <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Floating Chat Button */}
      <motion.div
        className="fixed bottom-8 right-8 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1, y: [0, -10, 0] }}
        transition={{
          scale: { duration: 0.5 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button className="bg-green-600 text-white p-4 rounded-full shadow-xl shadow-green-500/40 hover:bg-green-700 transition-colors">
          <MessageSquare size={24} fill="currentColor" />
        </button>
      </motion.div>
    </section>
  );
};

export default Contact;