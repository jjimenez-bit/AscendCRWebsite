import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';

export function Pricing({ onOpenSignUp }) {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="tarifas" className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#333333]">Tarifas Simples</h2>
          <p className="text-lg text-[#8A847A]">Acceso a ambas sedes sin complicaciones.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* 1. Membresía Ilimitada */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#333333] text-white rounded-3xl p-8 shadow-xl relative flex flex-col">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#F0532A] text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide">
              MÁS POPULAR
            </div>
            <h3 className="text-xl font-bold mb-2">Membresía Ilimitada</h3>
            <p className="text-gray-400 text-sm mb-6">La mejor opción para el escalador regular.</p>
            <div className="mb-6"><span className="text-4xl font-bold">₡45,000</span><span className="text-gray-400 text-sm">/mes</span></div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Acceso ilimitado a ambas sedes</li>
              <li className="flex items-start text-sm"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clases y cursos básicos</li>
              <li className="flex items-start text-sm"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clase yoga</li>
              <li className="flex items-start text-sm"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> 1 pase de invitado al mes</li>
              <li className="flex items-start text-sm"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Acceso anticipado a eventos</li>
              <li className="flex items-start text-sm"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Alquiler de equipo + ₡13.000/mes</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl bg-[#F0532A] hover:bg-[#d94a25] text-white font-bold transition-colors">Seleccionar</button>
          </motion.div>

          {/* 2. Membresía Juvenil */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#F7F5F0] rounded-3xl p-8 border border-gray-100 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-[#333333]">Membresía Juvenil</h3>
            <p className="text-[#8A847A] text-sm mb-6">Nuestra academia de jóvenes a partir de los 12 años.</p>
            <div className="mb-6"><span className="text-4xl font-bold text-[#333333]">₡45,000</span><span className="text-[#8A847A] text-sm">/mes</span></div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> 3 accesos a la semana</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clases guiadas con instructores</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clase yoga</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> 1 pase de invitado al mes</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Acceso anticipado a eventos</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Equipo incluido</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl border-2 border-[#333333] text-[#333333] font-bold hover:bg-[#333333] hover:text-white transition-colors">Seleccionar</button>
          </motion.div>

          {/* 3. Membresía Niños */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#F7F5F0] rounded-3xl p-8 border border-gray-100 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-[#333333]">Membresía Niños</h3>
            <p className="text-[#8A847A] text-sm mb-6">Nuestra primera introducción a la escalada para los más pequeños.</p>
            <div className="mb-6"><span className="text-4xl font-bold text-[#333333]">₡36,500</span><span className="text-[#8A847A] text-sm">/mes</span></div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> 1 acceso a la semana</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clases guiadas con instructores</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Equipo incluido</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl border-2 border-[#333333] text-[#333333] font-bold hover:bg-[#333333] hover:text-white transition-colors">Seleccionar</button>
          </motion.div>

          {/* 4. Membresía Estudiantil */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#F7F5F0] rounded-3xl p-8 border border-gray-100 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-[#333333]">Membresía Estudiantil</h3>
            <p className="text-[#8A847A] text-sm mb-6">Si estás estudiando esta es la mejor opción.</p>
            <div className="mb-6"><span className="text-4xl font-bold text-[#333333]">₡39,500</span><span className="text-[#8A847A] text-sm">/mes</span></div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Acceso ilimitado a ambas sedes</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clases y cursos básicos</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clase yoga</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> 1 pase de invitado al mes</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Equipo incluido</li>
              <li className="flex items-start text-sm text-gray-500 italic"><X className="h-4 w-4 mr-2 mt-1 flex-shrink-0"/> Únicamente menores de 25 años</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl border-2 border-[#333333] text-[#333333] font-bold hover:bg-[#333333] hover:text-white transition-colors">Seleccionar</button>
          </motion.div>

          {/* 6. Semanal Ilimitada */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#F7F5F0] rounded-3xl p-8 border border-gray-100 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-[#333333]">Semanal Ilimitada</h3>
            <p className="text-[#8A847A] text-sm mb-6">Si quieres tener la experiencia de escalar por 1 semana todo incluido.</p>
            <div className="mb-6"><span className="text-4xl font-bold text-[#333333]">₡18,000</span><span className="text-[#8A847A] text-sm">/semana</span></div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Acceso ilimitado a ambas sedes por 1 semana</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Clase yoga</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Equipo incluido</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl border-2 border-[#333333] text-[#333333] font-bold hover:bg-[#333333] hover:text-white transition-colors">Seleccionar</button>
          </motion.div>

          {/* 7. Pase del Día */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#F7F5F0] rounded-3xl p-8 border border-gray-100 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-[#333333]">Pase del Día</h3>
            <p className="text-[#8A847A] text-sm mb-6">Perfecto para visitantes.</p>
            <div className="mb-6"><span className="text-4xl font-bold text-[#333333]">₡9,500</span><span className="text-[#8A847A] text-sm">/día</span></div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Acceso a una sede por el día</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Uso de zonas de entrenamiento</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Alquiler de equipo + ₡1.000</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl border-2 border-[#333333] text-[#333333] font-bold hover:bg-[#333333] hover:text-white transition-colors">Comprar Pase</button>
          </motion.div>

          {/* 9. Clase Guiada de Escalada */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#F7F5F0] rounded-3xl p-8 border border-gray-100 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-[#333333]">Clase Guiada</h3>
            <p className="text-[#8A847A] text-sm mb-6">Una sesión de aprendizaje guiada por un instructor durante 2 horas.</p>
            <div className="mb-6"><span className="text-4xl font-bold text-[#333333]">₡13,000</span></div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Pase del día completo incluido</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> 2 horas con instructor certificado</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Uso de zonas de entrenamiento</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Equipo incluido</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl border-2 border-[#333333] text-[#333333] font-bold hover:bg-[#333333] hover:text-white transition-colors">Reservar Clase</button>
          </motion.div>

          {/* 10. Punch card */}
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#F7F5F0] rounded-3xl p-8 border border-gray-100 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-[#333333]">Punch Card</h3>
            <p className="text-[#8A847A] text-sm mb-6">Programas de pases para el escalador con su equipo propio.</p>
            <div className="mb-6 flex flex-col gap-1">
              <span className="text-2xl font-bold text-[#333333]">₡40,000 <span className="text-sm text-[#8A847A] font-normal">/ 5 pases (2 meses)</span></span>
              <span className="text-2xl font-bold text-[#333333]">₡66,500 <span className="text-sm text-[#8A847A] font-normal">/ 10 pases (4 meses)</span></span>
            </div>
            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Acceso a una sede por el día</li>
              <li className="flex items-start text-sm text-[#333333]"><ChevronRight className="h-4 w-4 text-[#F0532A] mr-2 mt-1 flex-shrink-0"/> Uso de zonas de entrenamiento</li>
              <li className="flex items-start text-sm text-gray-500 italic"><X className="h-4 w-4 mr-2 mt-1 flex-shrink-0"/> Equipo no incluido</li>
            </ul>
            <button onClick={onOpenSignUp} className="w-full py-3 rounded-xl border-2 border-[#333333] text-[#333333] font-bold hover:bg-[#333333] hover:text-white transition-colors">Comprar Pases</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
