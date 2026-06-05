import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export function Navbar({ onOpenSignUp }) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Primera vez', id: 'primera-vez' },
    { label: 'Sedes', id: 'sedes' },
    { label: 'Comunidad', id: 'comunidad' },
    { label: 'Precios', id: 'tarifas' },
    { label: 'Eventos', id: 'contacto' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-gray-200/50 py-3 shadow-sm' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer relative w-32 h-10" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <Image 
              src={isScrolled ? "/assets/ASCENDLOGOOSCURO.png" : "/assets/ASCENDLOGOCLARO.png"}
              alt="Ascend Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <button 
                key={item.label} 
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium hover:text-[#F0532A] transition-colors ${
                  isScrolled ? 'text-[#333333]' : 'text-white drop-shadow-md'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={onOpenSignUp} 
              className="bg-[#F0532A] hover:bg-[#d94a25] text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg"
            >
              Empieza a Escalar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`h-6 w-6 ${isScrolled ? 'text-[#333333]' : 'text-white'}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isScrolled ? 'text-[#333333]' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col mt-4">
              {navLinks.map((item) => (
                <button 
                  key={item.label} 
                  onClick={() => scrollTo(item.id)}
                  className="text-left text-[#333333] font-medium text-lg w-full"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => { onOpenSignUp(); setIsMobileMenuOpen(false); }} 
                className="bg-[#F0532A] text-white px-4 py-3 rounded-xl font-bold text-center mt-4"
              >
                Empieza a Escalar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
