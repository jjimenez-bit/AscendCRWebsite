import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

export function Contact() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="contacto" className="py-24 bg-white px-4 sm:px-6 lg:px-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="lg:w-1/2"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#333333]">Eventos corporativos</h2>
          <p className="text-lg text-[#8A847A] mb-8">
            ¿Buscas una actividad diferente para tu equipo de trabajo o para un cumpleaños? La escalada fomenta la confianza, la comunicación y el liderazgo. Contáctanos para armar un paquete a la medida de tu empresa o grupo.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-[#F7F5F0] p-3 rounded-full mr-4">
                <Mail className="h-6 w-6 text-[#F0532A]" />
              </div>
              <div className="flex items-center">
                <p className="text-[#8A847A] font-bold text-lg mt-1">hola@ascendcr.com</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-[#F7F5F0] p-3 rounded-full mr-4">
                <Phone className="h-6 w-6 text-[#F0532A]" />
              </div>
              <div className="flex items-center">
                <p className="text-[#8A847A] font-bold text-lg mt-1">8782-7474</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="lg:w-1/2 bg-[#F7F5F0] p-8 md:p-10 rounded-3xl"
        >
          <h3 className="text-2xl font-bold mb-6 text-[#333333]">Envíanos un mensaje</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#8A847A] mb-1">Nombre</label>
                <input type="text" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0532A]/50 bg-white" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8A847A] mb-1">Empresa (Opcional)</label>
                <input type="text" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0532A]/50 bg-white" placeholder="Tu empresa" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8A847A] mb-1">Email</label>
              <input type="email" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0532A]/50 bg-white" placeholder="correo@ejemplo.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8A847A] mb-1">Tipo de Consulta</label>
              <select className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0532A]/50 bg-white text-[#333333]">
                <option>Información General</option>
                <option>Team Building Corporativo</option>
                <option>Cumpleaños / Evento Privado</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8A847A] mb-1">Mensaje</label>
              <textarea rows={4} className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0532A]/50 bg-white" placeholder="Cuéntanos sobre tu evento..."></textarea>
            </div>
            <button type="button" className="w-full py-4 rounded-xl bg-[#333333] hover:bg-black text-white font-bold transition-colors mt-2">
              Enviar Mensaje
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
