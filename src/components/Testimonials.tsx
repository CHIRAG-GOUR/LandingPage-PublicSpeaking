import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Alex M.",
    role: "Software Engineer",
    text: "I used to freeze during standups. This course gave me practical scripts and the confidence to finally speak up. I just lead my first major client presentation!",
    rating: 5,
    gradient: "from-blue-50 to-indigo-50"
  },
  {
    name: "Sarah J.",
    role: "Startup Founder",
    text: "The module on impromptu speaking changed everything for my investor pitches. The framework they teach is so simple but unbelievably effective.",
    rating: 5,
    gradient: "from-emerald-50 to-teal-50"
  },
  {
    name: "David K.",
    role: "Marketing Director",
    text: "Unlike other courses that just tell you to 'be confident', this actually gives you the mechanical tools to project authority with your voice and body language.",
    rating: 5,
    gradient: "from-amber-50 to-orange-50"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-sea/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-6 font-heading tracking-tight"
          >
            Stories of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-sea to-brand-gold">Transformation</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto"
          >
            Don't just take our word for it. Here is what actual students have achieved.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10 }}
              className={`bg-slate-100 backdrop-blur-xl border border-slate-200 rounded-3xl p-8 relative`}
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-slate-900/5 rotate-180" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              
              <p className="text-slate-600 text-lg leading-relaxed mb-8 flex-1">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-slate-800 font-bold text-xl`}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
