import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export function Hero({ onOpenSignUp }) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <Image 
          src="/assets/HERO_BG.jpg"
          alt="Escalada en Ascend" 
          fill
          priority
          className="object-cover"
        />
      </div>
      
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
        >
          Descubre la Escalada.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light"
        >
          Únete a la comunidad más acogedora de Heredia. Muros de 10 metros, retos diferentes y el ambiente perfecto para desconectar de la rutina y conectar con personas increíbles.
        </motion.p>
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          onClick={onOpenSignUp}
          className="bg-[#F0532A] hover:bg-[#d94a25] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 mx-auto"
        >
          Empieza a Escalar <ChevronRight className="h-5 w-5" />
        </motion.button>
      </div>
    </section>
  );
}
