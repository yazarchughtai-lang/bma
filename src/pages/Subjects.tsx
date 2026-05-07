import { motion } from 'motion/react';
import { 
  Calculator, Atom, FlaskConical, Dna, 
  TrendingUp, Building2, Landmark, BookOpenText, 
  MonitorOff, Scale, Globe2, Brain
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SUBJECTS = [
  { id: 1, name: 'Mathematics', desc: 'Core logic and problem solving.', level: 'O/A Level', icon: Calculator },
  { id: 2, name: 'Physics', desc: 'Mechanics, matter, and theoretical concepts.', level: 'O/A Level', icon: Atom },
  { id: 3, name: 'Chemistry', desc: 'Organic, inorganic, and physical chemistry.', level: 'O/A Level', icon: FlaskConical },
  { id: 4, name: 'Biology', desc: 'Cellular processes to complex ecosystems.', level: 'O/A Level', icon: Dna },
  { id: 5, name: 'Economics', desc: 'Macro and microeconomic principles.', level: 'O/A Level', icon: TrendingUp },
  { id: 6, name: 'Business Studies', desc: 'Enterprise, marketing, and strategy.', level: 'O/A Level', icon: Building2 },
  { id: 7, name: 'Accounting', desc: 'Financial records and analytical skills.', level: 'O/A Level', icon: Landmark },
  { id: 8, name: 'English', desc: 'Language, literature, and comprehension.', level: 'O/A Level', icon: BookOpenText },
  { id: 9, name: 'Computer Science', desc: 'Algorithms, programming, and data.', level: 'O/A Level', icon: MonitorOff },
  { id: 10, name: 'Law', desc: 'Legal frameworks and case studies.', level: 'A Level', icon: Scale },
  { id: 11, name: 'History', desc: 'Modern history and source analysis.', level: 'O/A Level', icon: Globe2 },
  { id: 12, name: 'Psychology', desc: 'Human mind and psychological research.', level: 'A Level', icon: Brain },
];

export default function Subjects() {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h1 className="text-5xl font-serif text-primary mb-6 pt-10">Our Specializations</h1>
        <p className="text-xl text-primary opacity-80 max-w-2xl mx-auto font-light">
          We offer comprehensive preparation for Cambridge International Examinations across 12 core disciplines.
        </p>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex p-10 flex-col bg-white overflow-hidden border border-[#E4E8F0] shadow-sm">
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-serif text-2xl font-bold text-primary">All Subjects</h2>
          <span className="text-[11px] font-bold text-secondary uppercase tracking-tighter">12 Disciplines</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {SUBJECTS.map((subject, index) => {
            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-[#F4F6FA] border border-[#F4F6FA] hover:border-secondary p-6 rounded-sm transition-colors flex flex-col items-start"
              >
                <div className="text-secondary font-bold text-xs uppercase mb-1">
                  {subject.name}
                </div>
                <div className="text-[10px] text-primary opacity-60 uppercase font-bold tracking-wider mb-3">
                  {subject.level} &bull; Core Concept Focused
                </div>
                <p className="text-primary opacity-80 mb-6 flex-1 text-sm leading-relaxed">{subject.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA Box */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-primary rounded-sm p-10 md:p-16 text-center relative overflow-hidden border border-[#E4E8F0]">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2000&auto=format&fit=crop')] bg-cover opacity-10 mix-blend-luminosity"></div>
           <div className="relative z-10 text-white">
             <h2 className="text-4xl font-serif mb-6">Need help choosing subjects?</h2>
             <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg font-light flex flex-col justify-center gap-2">
               <span>Our academic counselors help O-Level and A-Level students select the optimal subjects for their university goals.</span>
             </p>
             <Link
                to="/contact"
                className="inline-block bg-secondary text-primary px-6 py-3 font-bold uppercase text-xs tracking-widest text-center hover:bg-opacity-90 rounded-sm"
              >
                Schedule Counseling
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
