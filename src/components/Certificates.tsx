import React from 'react';
import { Award, ExternalLink, Calendar, Plus } from 'lucide-react';
import { certificates } from '../data/portfolio';

const Certificates = () => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  return (
    <section id="certificates" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Certificaciones
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mis certificaciones profesionales que avalan mi experiencia y conocimientos
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {certificates.map((certificate) => (
            <div
              key={certificate.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Certificate Image/Icon */}
              <div className="relative h-48 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                {certificate.image ? (
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Award size={64} className="text-blue-600" />
                )}
                <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md">
                  <Award className="text-blue-600" size={20} />
                </div>
              </div>

              {/* Certificate Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {certificate.title}
                </h3>
                <p className="text-blue-600 font-semibold mb-4">
                  {certificate.issuer}
                </p>
                
                <div className="flex items-center text-gray-500 mb-4">
                  <Calendar size={16} className="mr-2" />
                  <span className="text-sm">{formatDate(certificate.date)}</span>
                </div>

                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors space-x-2 text-sm"
                  >
                    <ExternalLink size={16} />
                    <span>Ver Credencial</span>
                  </a>
                )}
              </div>
            </div>
          ))}

          {/* Add More Certificate Card */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-dashed border-gray-300 hover:border-blue-400 transition-all duration-300 transform hover:-translate-y-2 flex items-center justify-center min-h-[320px]">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Más Certificaciones
              </h3>
              <p className="text-gray-500 text-sm mb-4">
                Siempre aprendiendo y certificándome en nuevas tecnologías
              </p>
              <div className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm">
                <Award size={16} className="mr-2" />
                <span>En progreso...</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certification Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl text-center shadow-md">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {certificates.length}
            </div>
            <div className="text-gray-700 text-sm">
              Certificaciones Obtenidas
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl text-center shadow-md">
            <div className="text-3xl font-bold text-green-600 mb-2">
              2023
            </div>
            <div className="text-gray-700 text-sm">
              Año Más Activo
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl text-center shadow-md">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              4
            </div>
            <div className="text-gray-700 text-sm">
              Tecnologías Principales
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl text-center shadow-md">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              100%
            </div>
            <div className="text-gray-700 text-sm">
              Certificaciones Válidas
            </div>
          </div>
        </div>

        {/* Learning Philosophy */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
          <Award size={48} className="text-blue-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Compromiso con el Aprendizaje Continuo
          </h3>
          <p className="text-gray-700 max-w-2xl mx-auto">
            La tecnología evoluciona constantemente, y yo evoluciono con ella. 
            Cada certificación representa no solo conocimiento adquirido, sino un 
            compromiso continuo con la excelencia profesional.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Certificates;