import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';

export function Locations() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="sedes" className="py-24 bg-white px-4 sm:px-6 lg:px-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#333333]">Nuestras Sedes en Heredia</h2>
          <p className="text-[#8A847A] text-lg">Dos gimnasios, una misma comunidad. Encuentra el estilo que más te guste en nuestras ubicaciones.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Bouldering Gym */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="rounded-3xl overflow-hidden bg-[#F7F5F0] shadow-sm border border-gray-100"
          >
            <div className="relative h-64 w-full overflow-hidden">
              <Image 
                src="/assets/SEDEBOULDER_V2.jpg" 
                alt="Sede Bouldering" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 md:p-10">
              <div className="inline-block px-3 py-1 bg-[#333333] text-white text-xs font-bold rounded-full mb-4">
                SEDE BOULDERING
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#333333]">Ascend Boulder Room</h3>
              <p className="text-[#8A847A] mb-6">
                El lugar perfecto para resolver problemas sin cuerdas. Rutas dinámicas y zona de entrenamiento.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-sm font-medium text-[#333333]">
                  <MapPin className="h-5 w-5 text-[#F0532A] mr-3" /> Pirro, Heredia
                </div>
                <div className="flex items-center text-sm font-medium text-[#333333]">
                  <Clock className="h-5 w-5 text-[#F0532A] mr-3" /> Lun - Vie: 4 p.m. - 9 p.m.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sport Climbing Gym */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="rounded-3xl overflow-hidden bg-[#F7F5F0] shadow-sm border border-gray-100"
          >
            <div className="relative h-64 w-full overflow-hidden">
              <Image 
                src="/assets/SEDEDEPORTIVA_V2.jpg" 
                alt="Sede Ruta Deportiva" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 md:p-10">
              <div className="inline-block px-3 py-1 bg-[#F0532A] text-white text-xs font-bold rounded-full mb-4">
                SEDE RUTA DEPORTIVA
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#333333]">Ascend Climbing & Fitness</h3>
              <p className="text-[#8A847A] mb-6">
                Nuestra instalación con muros de hasta 10 metros de altura. Ideal para desarrollar resistencia.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-sm font-medium text-[#333333]">
                  <MapPin className="h-5 w-5 text-[#F0532A] mr-3" /> San Pablo, Heredia
                </div>
                <div className="flex items-center text-sm font-medium text-[#333333]">
                  <Clock className="h-5 w-5 text-[#F0532A] mr-3" /> Lun - Vie: 4 p.m. - 9 p.m. | Sab: 10 a.m. - 3 p.m.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
