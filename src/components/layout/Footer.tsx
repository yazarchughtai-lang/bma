import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1B2A4A] text-white py-12 md:py-6 px-10 flex flex-col md:flex-row items-center justify-between text-xs mt-auto">
      <div className="flex flex-col md:flex-row gap-6 opacity-80 mb-6 md:mb-0 text-center md:text-left">
        <span className="font-semibold uppercase tracking-wider">ADDRESS: <span className="font-normal ml-1">Plot 14-B, Civic Centre, Johar Town, Lahore</span></span>
        <span className="font-semibold uppercase tracking-wider">WHATSAPP: <span className="font-normal ml-1">+92 300 1234567</span></span>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <span className="opacity-60 uppercase tracking-widest text-[10px]">Trusted by parents in DHA & Gulberg</span>
        <div className="hidden md:block w-px h-6 bg-white opacity-20"></div>
        <Link to="/contact" className="flex items-center gap-2 text-[#E8A020] font-bold">
          <div className="w-2 h-2 rounded-sm bg-green-500 animate-pulse"></div>
          WHATSAPP CHAT
        </Link>
      </div>
    </footer>
  );
}
