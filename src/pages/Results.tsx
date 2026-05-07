import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Ahmed K.',
    grade: '4 A*s in A-Level',
    uni: 'Admitted to UCL',
    quote: 'The rigorous mock exams at BrightMind prepared me completely. When I sat for the actual Cambridge exams, it felt like just another test.',
  },
  {
    name: 'Sara M.',
    grade: '8 A*s in O-Level',
    uni: 'Root Ivy Scholar',
    quote: 'The teachers genuinely care. The conceptual clarity I got here, especially in Physics and Chemistry, was a game-changer.',
  },
  {
    name: 'Rafay T.',
    grade: 'A* in A-Level Math & Further Math',
    uni: 'Admitted to LUMS',
    quote: 'If you want a high grade in Mathematics, this is the only place to go. Sir Ahmed\'s approach makes the hardest topics intuitive.',
  },
  {
    name: 'Fatima Z.',
    grade: 'World Distinction in Sociology',
    uni: 'LSE Graduate',
    quote: 'I joined aiming for a B, and I got a World Distinction. The tailored feedback and essay structures were phenomenal.',
  },
];

const TIMELINE = [
  { year: '2023', text: 'Highest number of A/A*s in the region (120+)' },
  { year: '2022', text: 'Two World Distinctions (Math & Business)' },
  { year: '2021', text: '98% overall pass rate during pandemic batch' },
  { year: '2020', text: 'Expanded A-Level Sciences program' },
];

export default function Results() {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Header */}
      <section className="bg-[#1B2A4A] text-white py-24 mb-20 relative overflow-hidden border-b border-[#E4E8F0]">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-serif mb-6 text-white">Proven <span className="text-secondary italic">Excellence.</span></h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
              Numbers that speak for themselves. We don't just promise results; we deliver them year after year.
            </p>
         </div>
      </section>

      {/* Grade Achievements */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-24">
         <div className="grid md:grid-cols-3 bg-white shadow-sm border border-[#E4E8F0]">
            <div className="p-10 text-center border-b md:border-b-0 md:border-r border-[#E4E8F0]">
               <div className="text-5xl font-bold text-secondary mb-2">350<span className="text-secondary">+</span></div>
               <div className="text-primary font-bold uppercase tracking-widest text-[10px] opacity-60">A* Grades (Since 2018)</div>
            </div>
            <div className="p-10 text-center bg-[#F4F6FA] border-b md:border-b-0 md:border-r border-[#E4E8F0]">
               <div className="text-5xl font-bold text-secondary mb-2">15</div>
               <div className="text-primary font-bold uppercase tracking-widest text-[10px] opacity-60">World & Regional Distinctions</div>
            </div>
            <div className="p-10 text-center">
               <div className="text-5xl font-bold text-secondary mb-2">95<span className="text-secondary">%</span></div>
               <div className="text-primary font-bold uppercase tracking-widest text-[10px] opacity-60">Students achieving A/A*</div>
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#F4F6FA] py-24 border-y border-[#E4E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <h2 className="text-4xl md:text-5xl font-serif text-primary text-center mb-16">Alumni Stories</h2>
           <div className="grid md:grid-cols-2 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`${i % 2 === 0 ? 'bg-primary text-white' : 'bg-white text-primary border border-[#E4E8F0]'} p-8 rounded-sm relative shadow-sm`}
                >
                  <p className="text-base italic mb-8 relative z-10 leading-relaxed font-light opacity-90">"{t.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className={`${i % 2 === 0 ? 'bg-secondary text-primary' : 'bg-[#F4F6FA] text-primary'} font-bold px-3 py-2 text-xl leading-none rounded-sm`}>A*</div>
                    <div>
                      <div className="font-bold text-sm uppercase tracking-wider">{t.name} &bull; <span className="opacity-70">{t.grade}</span></div>
                      <div className="text-[10px] uppercase font-bold tracking-widest opacity-60 mt-1">{t.uni}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24">
         <h2 className="text-4xl font-serif text-primary text-center mb-16">History of Achievement</h2>
         <div className="space-y-4">
            {TIMELINE.map((item, index) => (
               <div key={item.year} className="flex items-center gap-6 p-4 border border-[#E4E8F0] hover:border-secondary transition-colors bg-[#F4F6FA] rounded-sm group">
                  <div className="font-bold text-2xl text-secondary px-4 py-2 bg-white rounded-sm border border-[#E4E8F0] group-hover:border-secondary transition-colors">
                    {item.year}
                  </div>
                  <div className="flex-1">
                    <p className="text-lg text-primary font-serif">{item.text}</p>
                  </div>
               </div>
            ))}
         </div>
      </section>
    </div>
  );
}
