import { motion } from 'motion/react';
import { Award, BookOpen, Presentation } from 'lucide-react';

const TUTORS = [
  {
    name: 'Sir Ahmed Raza',
    subject: 'A-Level Mathematics',
    edu: 'MSc Mathematics, LUMS',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Miss Zainab Ali',
    subject: 'O/A Level Biology',
    edu: 'BDS, King Edward Medical',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Sir Farhan Tariq',
    subject: 'A-Level Physics',
    edu: 'BSc Engineering, UET',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop',
  },
];

export default function About() {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Story Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center bg-[#F4F6FA] border border-[#E4E8F0]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-12 border-r border-[#E4E8F0]"
          >
            <div className="mb-4 inline-block bg-primary text-white px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-bold rounded-sm">
              Our Story
            </div>
            <h1 className="text-5xl lg:text-6xl font-serif text-primary mb-8 leading-tight">
              A Legacy of <br /><span className="text-secondary italic">Excellence.</span>
            </h1>
            <p className="text-lg text-primary opacity-80 leading-relaxed mb-6 font-light">
              Founded in 2018 in the educational hub of Johar Town, Lahore, BrightMind Academy started with a simple vision: to redefine how O-Level and A-Level subjects are taught. 
            </p>
            <p className="text-lg text-primary opacity-80 leading-relaxed mb-6 font-light">
              We moved away from the crowded, traditional tutoring centers to a personalized, data-driven approach. Here, students are not just numbers. They are future doctors, engineers, economists, and leaders.
            </p>
            <p className="text-lg text-primary opacity-80 leading-relaxed font-light">
              Today, with over 500 alumni in top universities worldwide, we continue our commitment to academic rigor, conceptual clarity, and unparalleled mentorship.
            </p>
          </motion.div>
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="relative p-12 hidden lg:flex items-center justify-center h-full"
          >
             <div className="w-full h-full bg-accent relative overflow-hidden border border-[#E4E8F0] shadow-sm rounded-sm">
                <img 
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
                  alt="Academy Building" 
                  className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80"
                />
                <div className="absolute top-4 left-4 bg-primary text-white px-4 py-2 rounded-sm text-center border border-[#E4E8F0]">
                  <div className="text-2xl font-serif leading-none mb-1">2018</div>
                  <div className="text-secondary text-[8px] font-bold tracking-widest uppercase">Established</div>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-primary text-white py-24 my-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="mb-4 inline-block bg-white text-primary px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-bold rounded-sm">
              Philosophy
            </div>
            <h2 className="text-4xl font-serif mb-6">Our Teaching Philosophy</h2>
            <p className="text-white/80 text-lg font-light">We believe in a structured approach that leaves nothing to chance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-[#121C32] border border-[#2A3A5A] p-8 rounded-sm">
                <BookOpen className="text-secondary h-8 w-8 mb-6" />
                <h3 className="text-2xl font-serif mb-2">Conceptual Depth</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">Moving beyond rote memorization to ensure students truly grasp the underlying principles.</p>
             </div>
             <div className="bg-[#121C32] border border-[#2A3A5A] p-8 rounded-sm">
                <Presentation className="text-secondary h-8 w-8 mb-6" />
                <h3 className="text-2xl font-serif mb-2">Exam Technique</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">Mastering Cambridge mark schemes, examiner reports, and precise answering methodologies.</p>
             </div>
             <div className="bg-[#121C32] border border-[#2A3A5A] p-8 rounded-sm">
                <Award className="text-secondary h-8 w-8 mb-6" />
                <h3 className="text-2xl font-serif mb-2">Continuous Eval</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">Weekly tests and full mock exams to benchmark progress and eliminate weaknesses before finals.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Leadership / Tutors */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
         <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-6">Elite Faculty</h2>
            <p className="text-lg text-primary opacity-80 font-light">
              Our faculty comprises seasoned educators and high-achieving alumni who know exactly what it takes to secure an A*.
            </p>
         </div>
         
         <div className="grid md:grid-cols-3 gap-10">
           {TUTORS.map((tutor, i) => (
             <motion.div 
                key={tutor.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white border border-[#E4E8F0] p-4 rounded-sm"
             >
               <div className="aspect-[3/4] mb-4 overflow-hidden rounded-sm bg-accent border border-[#E4E8F0]">
                 <img 
                    src={tutor.image} 
                    alt={tutor.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                 />
               </div>
               <h3 className="text-xl font-serif text-primary mb-2">{tutor.name}</h3>
               <div className="text-secondary font-bold text-[10px] uppercase tracking-wide mb-1 opacity-80">{tutor.subject}</div>
               <div className="text-primary opacity-60 text-xs font-light tracking-wide">{tutor.edu}</div>
             </motion.div>
           ))}
         </div>
      </section>
    </div>
  );
}
