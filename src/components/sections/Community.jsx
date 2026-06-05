import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mountain, Calendar, Users } from 'lucide-react';

export function Community() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const futureEvents = [
    { date: '15 MAY', title: 'Noche de Principiantes', desc: 'Música en vivo, pizzas y escalada relajada para quienes recién empiezan.' },
    { date: '28 MAY', title: 'Competencia Amistosa: Bouldering', desc: 'Compite por diversión y premios de nuestros patrocinadores.' },
    { date: '10 JUN', title: 'Taller de Técnica de Escalada', desc: 'Aprende a posicionar tus pies y ahorrar energía con nuestros expertos.' }
  ];

  return (
    <section id="comunidad" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Community / The Third Space Section */}
      <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="lg:w-1/2"
        >
          <div className="relative aspect-[4/5] md:aspect-square w-full rounded-3xl overflow-hidden shadow-xl z-10">
            <Image 
              src="/assets/COMUNIDAD_V2.jpg"
              alt="Comunidad Ascend" 
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-full h-full bg-[#F0532A]/10 rounded-3xl z-0"></div>
        </motion.div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="lg:w-1/2 space-y-8"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#333333]">Más que un gimnasio, tu comunidad.</h2>
            <p className="text-lg text-[#8A847A]">
              Ascend está diseñado para ser ese lugar entre el trabajo y tu casa donde vienes a desconectar de las pantallas, mover tu cuerpo y conectar genuinamente con otras personas.
            </p>
          </div>

          <ul className="space-y-6">
            <li className="flex">
              <div className="flex-shrink-0 mr-4 mt-1">
                <div className="bg-white p-2 rounded-full shadow-sm">
                  <Mountain className="h-6 w-6 text-[#F0532A]" />
                </div>
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#333333]">Route Setting Nacionalmente Reconocido</h4>
                <p className="text-[#8A847A] text-sm">Nuestras rutas son famosas en toda Costa Rica. Diseñadas meticulosamente para desafiar tanto la mente como el cuerpo de todos los niveles.</p>
              </div>
            </li>
            <li className="flex">
              <div className="flex-shrink-0 mr-4 mt-1">
                <div className="bg-white p-2 rounded-full shadow-sm">
                  <Calendar className="h-6 w-6 text-[#F0532A]" />
                </div>
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#333333]">Eventos Legendarios</h4>
                <p className="text-[#8A847A] text-sm">Desde festivales y campeonatos nacionales hasta noches de karaoke y fiestas de halloween. Siempre hay una razón para celebrar.</p>
              </div>
            </li>
            <li className="flex">
              <div className="flex-shrink-0 mr-4 mt-1">
                <div className="bg-white p-2 rounded-full shadow-sm">
                  <Users className="h-6 w-6 text-[#F0532A]" />
                </div>
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#333333]">Networking Auténtico</h4>
                <p className="text-[#8A847A] text-sm">Escala junto a profesionales afines. La escalada crea vínculos rápidos basados en la confianza y la resolución de problemas en conjunto.</p>
              </div>
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Próximos Eventos - Bright style as requested */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="bg-[#F0532A] rounded-3xl p-8 md:p-12 shadow-lg"
      >
        <div className="mb-8">
          <h3 className="text-3xl font-bold text-white mb-2">
            Próximos Eventos
          </h3>
          <p className="text-orange-100 text-lg">Vive la experiencia de nuestra comunidad al máximo.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {futureEvents.map((event, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-colors cursor-pointer">
              <span className="inline-block px-3 py-1 bg-white text-[#F0532A] font-bold text-xs rounded-full mb-4">
                {event.date}
              </span>
              <h4 className="text-xl font-bold text-white mb-2">
                {event.title}
              </h4>
              <p className="text-orange-50 text-sm leading-relaxed">
                {event.desc}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
