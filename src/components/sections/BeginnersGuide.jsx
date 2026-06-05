import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Users } from 'lucide-react';

export function BeginnersGuide() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <section id="primera-vez" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#333333]">¿Primera vez escalando?</h2>
        <p className="text-lg text-[#8A847A]">
          Es mucho más fácil de lo que crees. No necesitas experiencia previa ni equipo especial para comenzar. Estamos aquí para guiarte en cada paso.
        </p>
      </motion.div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-10"
      >
        <motion.div variants={fadeIn} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="bg-[#F7F5F0] w-14 h-14 rounded-full flex items-center justify-center mb-6">
            <ShieldCheck className="h-7 w-7 text-[#F0532A]" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-[#333333]">Entorno 100% Seguro</h3>
          <p className="text-[#8A847A]">
            Tu seguridad es nuestra prioridad. Contamos con las certificaciones más estrictas para la enseñanza de la escalada en Costa Rica.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="bg-[#F7F5F0] w-14 h-14 rounded-full flex items-center justify-center mb-6">
            <HeartHandshake className="h-7 w-7 text-[#F0532A]" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-[#333333]">Instructores Pacientes</h3>
          <p className="text-[#8A847A]">
            Nuestro equipo se caracteriza por su gentileza y pasión por enseñar. Tomaremos el tiempo necesario para que te sientas cómodo.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="bg-[#F7F5F0] w-14 h-14 rounded-full flex items-center justify-center mb-6">
            <Users className="h-7 w-7 text-[#F0532A]" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-[#333333]">Clases de Orientación</h3>
          <p className="text-[#8A847A]">
            Ofrecemos clases introductorias diarias donde te enseñamos lo básico, te damos el equipo y te presentamos a la comunidad.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
