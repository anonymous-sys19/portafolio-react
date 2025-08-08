import React from 'react';
import { Heart, Code, Coffee } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold text-blue-400">GM</span>
              <span className="text-xl font-semibold">{personalInfo.name}</span>
            </div>
            <p className="text-gray-400">
              {personalInfo.title} apasionado por crear soluciones digitales innovadoras.
            </p>
            <p className="text-gray-400 text-sm">
              📍 {personalInfo.location}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-400">Enlaces Rápidos</h3>
            <div className="space-y-2">
              {[
                { id: 'about', label: 'Acerca de Mí' },
                { id: 'experience', label: 'Experiencia' },
                { id: 'projects', label: 'Proyectos' },
                { id: 'certificates', label: 'Certificados' },
                { id: 'contact', label: 'Contacto' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    const element = document.getElementById(item.id);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="block text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-400">Contacto</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <a 
                href={`mailto:${personalInfo.email}`}
                className="block hover:text-blue-400 transition-colors"
              >
                {personalInfo.email}
              </a>
              <a 
                href={`tel:${personalInfo.phone}`}
                className="block hover:text-blue-400 transition-colors"
              >
                {personalInfo.phone}
              </a>
              <div className="pt-2">
                <p className="text-gray-500 text-xs">
                  Disponible para proyectos freelance y oportunidades laborales
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>© {currentYear} {personalInfo.name}.</span>
              <span>Hecho con</span>
              <Heart size={16} className="text-red-500" />
              <span>y</span>
              <Code size={16} className="text-blue-400" />
              <span>en Costa Rica</span>
              <Coffee size={16} className="text-yellow-600" />
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Construido con React + TypeScript + Tailwind CSS</span>
            </div>
          </div>
        </div>

        {/* Easter Egg */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-600">
            "El código es poesía en movimiento" - GM
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;