import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, ChevronRight } from 'lucide-react';

export function Bookings() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="reservas" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="flex flex-col md:flex-row justify-between items-end mb-12"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#333333]">Reserva tu espacio</h2>
          <p className="text-lg text-[#8A847A]">Asegura tu lugar en nuestras clases y cursos especializados.</p>
        </div>
        <button className="mt-6 md:mt-0 text-[#F0532A] font-bold hover:underline flex items-center">
          Ver Calendario Completo <ChevronRight className="h-4 w-4 ml-1" />
        </button>
      </motion.div>

      <div className="space-y-4">
        {[
          { name: "Orientación para Principiantes", time: "Hoy, 6:00 PM", location: "Sede Bouldering", spots: "3 espacios libres" },
          { name: "Certificación de Belay (Aseguramiento)", time: "Mañana, 7:00 PM", location: "Sede Ruta", spots: "Lleno" },
          { name: "Curso: Intro a la Escalada en Punta", time: "Jueves, 6:30 PM", location: "Sede Ruta", spots: "5 espacios libres" },
          { name: "Yoga para Escaladores", time: "Viernes, 7:00 AM", location: "Sede Bouldering", spots: "8 espacios libres" }
        ].map((cls, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-center hover:shadow-md transition-shadow"
          >
            <div className="mb-4 md:mb-0 w-full md:w-auto">
              <h4 className="font-bold text-lg text-[#333333]">{cls.name}</h4>
              <div className="flex flex-wrap gap-4 text-sm text-[#8A847A] mt-2">
                <span className="flex items-center"><Clock className="h-4 w-4 mr-1" /> {cls.time}</span>
                <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> {cls.location}</span>
              </div>
            </div>
            <div className="flex items-center w-full md:w-auto justify-between md:justify-end gap-6">
              <span className={`text-sm font-medium ${cls.spots === 'Lleno' ? 'text-red-500' : 'text-green-600'}`}>
                {cls.spots}
              </span>
              <button 
                disabled={cls.spots === 'Lleno'}
                className={`px-6 py-2 rounded-xl font-bold transition-colors ${
                  cls.spots === 'Lleno' 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-[#F0532A]/10 text-[#F0532A] hover:bg-[#F0532A] hover:text-white'
                }`}
              >
                {cls.spots === 'Lleno' ? 'Lista de Espera' : 'Reservar'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
