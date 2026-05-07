import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Trophy, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SVGProps } from 'react';

const STATS = [
  { value: '500+', label: 'Students Taught', icon: Users },
  { value: '95%', label: 'A/A* Pass Rate', icon: Trophy },
  { value: '8', label: 'Years Experience', icon: Clock },
  { value: '12', label: 'Core Subjects', icon: BookOpen },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-accent pt-20 border-b border-[#E4E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-primary text-white px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-bold mb-4 rounded-sm">
              Prime O/A Level Center in Johar Town
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-tight mb-6">
              Unlock Your <br/>
              <span className="text-secondary italic">Academic Potential</span>
            </h1>
            <p className="text-lg md:text-xl text-primary opacity-80 mb-10 max-w-xl font-light">
              Join Lahore's most prestigious tutoring academy. We provide expert-led Cambridge O-Level & A-Level preparation designed for excellence and guaranteed results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex justify-center items-center gap-2 rounded-sm bg-secondary px-6 py-3 font-bold uppercase text-xs tracking-widest text-primary hover:bg-opacity-90 transition-all border border-secondary"
              >
                Book a Free Trial Class <ArrowRight size={16} />
              </Link>
              <Link
                to="/results"
                className="inline-flex justify-center items-center gap-2 rounded-sm border border-primary px-6 py-3 font-bold uppercase text-xs tracking-widest text-primary hover:bg-primary hover:text-white transition-all"
              >
                View Results
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative h-[600px] w-full"
          >
            <div className="absolute inset-0 bg-primary rounded-sm overflow-hidden border border-[#E4E8F0] shadow-sm">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-overlay"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white p-6 border border-[#E4E8F0] shadow-sm">
                <div className="font-serif text-2xl text-primary mb-2">"Structured for distinctions."</div>
                <div className="text-primary opacity-70 text-xs font-bold uppercase tracking-wider">— Dr. Usman, Parent</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="grid grid-cols-2 md:grid-cols-4 bg-white shadow-sm border border-[#E4E8F0]">
            {STATS.map((stat, index) => {
              // const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col items-center text-center p-6 ${index !== 0 ? 'border-l border-[#F4F6FA]' : ''} ${index === 1 || index === 3 ? 'border-t border-t-[#F4F6FA] md:border-t-0' : ''}`}
                >
                  <div className="text-4xl font-bold text-secondary mb-2 tracking-tight">{stat.value}</div>
                  <div className="text-[10px] text-primary uppercase font-bold opacity-60 tracking-wider">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#E4E8F0]">
                 <img 
                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop" 
                    alt="Students studying"
                    className="w-full h-full object-cover grayscale opacity-90 transition-all duration-700"
                  />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-[#1B2A4A] p-8 rounded-sm shadow-sm w-64 hidden md:block border border-[#E4E8F0]">
                <QuoteIcon className="text-secondary/20 h-16 w-16 absolute -top-4 -left-4" />
                <p className="text-white italic font-serif text-lg relative z-10">We don't teach to test, we teach to master.</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Raising the Bar in Lahore</h2>
              <p className="text-lg text-primary opacity-80 mb-6 leading-relaxed">
                Located in the heart of Johar Town, BrightMind Academy has established itself as the leading destination for Cambridge International Examinations preparation.
              </p>
              <p className="text-lg text-primary opacity-80 mb-8 leading-relaxed">
                Our focused methodology, elite faculty, and rigorously tailored resources ensure every student thrives academically while developing critical thinking skills that last a lifetime.
              </p>
              <ul className="space-y-4 mb-10">
                {['Small batch sizes (Max 15)', 'Past paper rigour & mock exams', 'Detailed parent reporting', 'Air-conditioned modern campus'].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-primary font-medium"
                  >
                    <div className="h-6 w-6 bg-accent border border-[#E4E8F0] flex items-center justify-center shrink-0 rounded-sm">
                       <div className="h-2 w-2 bg-secondary" />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function QuoteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  )
}
