import React from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="bg-[#333333] text-white pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="relative w-32 h-10 mb-6">
            <Image 
              src="/assets/ASCENDLOGOCLARO.png"
              alt="Ascend Logo"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-gray-400 text-sm mb-6">
            Construyendo comunidad a través de la escalada segura y de primer nivel.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaInstagram className="h-6 w-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaFacebook className="h-6 w-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaYoutube className="h-6 w-6" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Enlaces Rápidos</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><a href="#primera-vez" className="hover:text-[#F0532A] transition-colors">Empezar a Escalar</a></li>
            <li><a href="#sedes" className="hover:text-[#F0532A] transition-colors">Nuestras Sedes</a></li>
            <li><a href="#comunidad" className="hover:text-[#F0532A] transition-colors">Comunidad</a></li>
            <li><a href="#tarifas" className="hover:text-[#F0532A] transition-colors">Precios</a></li>
            <li><a href="#contacto" className="hover:text-[#F0532A] transition-colors">Eventos Corporativos</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Horarios</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li>
              <span className="text-white font-medium">Ascend Boulder Room (Pirro):</span><br />
              Lun - Vie: 4 p.m. - 9 p.m.
            </li>
            <li>
              <span className="text-white font-medium">Ascend Climbing & Fitness (San Pablo):</span><br />
              Lun - Vie: 4 p.m. - 9 p.m.<br />
              Sab: 11 a.m. - 3 p.m.
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Suscríbete para enterarte de nuestros eventos legendarios y nuevas rutas.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Tu correo" className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-[#F0532A]" />
            <button className="bg-[#F0532A] hover:bg-[#d94a25] px-4 py-2 rounded-lg transition-colors flex items-center justify-center">
              <ChevronRight className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center">
        <p>© 2026 Ascend Climbing. Todos los derechos reservados.</p>
        <div className="space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
        </div>
      </div>
    </footer>
  );
}
