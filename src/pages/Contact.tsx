import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 mb-20 text-center">
         <h1 className="text-5xl md:text-7xl font-serif text-primary mb-6">Get in Touch</h1>
         <p className="text-xl text-primary opacity-80 max-w-2xl mx-auto font-light">
           Visit our Johar Town campus or message us to book a free trial class.
         </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Info and Form */}
          <div>
            <h2 className="text-3xl font-serif text-primary mb-8 border-b border-[#E4E8F0] pb-4">Contact Information</h2>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 bg-[#F4F6FA] border border-[#E4E8F0] rounded-sm flex items-center justify-center shrink-0">
                  <MapPin className="text-secondary h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#1B2A4A] mb-1">Campus Address</h4>
                  <p className="text-primary opacity-80">123 Block G, Johar Town<br/>Lahore, Pakistan, 54000</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-[#F4F6FA] border border-[#E4E8F0] rounded-sm flex items-center justify-center shrink-0">
                  <Phone className="text-secondary h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#1B2A4A] mb-1">Phone & WhatsApp</h4>
                  <p className="text-primary opacity-80">+92 300 1234567</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-[#F4F6FA] border border-[#E4E8F0] rounded-sm flex items-center justify-center shrink-0">
                  <Clock className="text-secondary h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#1B2A4A] mb-1">Operating Hours</h4>
                  <p className="text-primary opacity-80">Mon-Sat: 3:00 PM – 9:00 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F4F6FA] p-8 rounded-sm border border-[#E4E8F0]">
              <h3 className="text-2xl font-serif text-primary mb-6">Book a Free Trial</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">First Name</label>
                    <input type="text" className="w-full rounded-sm border border-[#E4E8F0] px-4 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors bg-white font-light text-sm" placeholder="Ali" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Last Name</label>
                    <input type="text" className="w-full rounded-sm border border-[#E4E8F0] px-4 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors bg-white font-light text-sm" placeholder="Khan" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">WhatsApp Number</label>
                  <input type="tel" className="w-full rounded-sm border border-[#E4E8F0] px-4 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors bg-white font-light text-sm" placeholder="0300 1234567" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Subject of Interest</label>
                  <select className="w-full rounded-sm border border-[#E4E8F0] px-4 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors bg-white font-light text-sm">
                    <option>Mathematics</option>
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Economics</option>
                    <option>Other</option>
                  </select>
                </div>
                <button type="submit" className="w-full rounded-sm bg-primary px-4 py-4 text-white font-bold uppercase text-xs tracking-widest hover:bg-primary-dark transition-colors mt-2">
                  Submit Request
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="h-full min-h-[400px] rounded-sm overflow-hidden bg-[#F4F6FA] relative border border-[#E4E8F0] shadow-sm">
            {/* Generic placeholder for Google Maps embed */}
            <div className="absolute inset-0 flex items-center justify-center flex-col text-primary opacity-60">
               <MapPin size={48} className="mb-4" />
               <p className="font-serif text-lg">Google Maps Placeholder</p>
               <p className="text-xs uppercase tracking-widest font-bold mt-1">123 Block G, Johar Town, Lahore</p>
            </div>
            <img 
               src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
               alt="Map placeholder" 
               className="w-full h-full object-cover mix-blend-overlay opacity-20 grayscale"
            />
          </div>
          
        </div>
      </div>
    </div>
  );
}
