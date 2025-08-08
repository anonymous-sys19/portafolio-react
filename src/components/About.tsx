import React from 'react';
import { Code, Database, Server, Smartphone } from 'lucide-react';
import { skills } from '../data/portfolio';

const About = () => {
  const skillCategories = {
    frontend: { icon: Code, title: 'Frontend', color: 'text-blue-600' },
    backend: { icon: Server, title: 'Backend', color: 'text-green-600' },
    database: { icon: Database, title: 'Database', color: 'text-purple-600' },
    tools: { icon: Smartphone, title: 'Herramientas', color: 'text-orange-600' }
  };

  const getSkillsByCategory = (category: string) => {
    return skills.filter(skill => skill.category === category);
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Acerca de Mí
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desarrollador apasionado por crear soluciones digitales innovadoras que generen 
            impacto real en los negocios y la vida de las personas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Text */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Mi Historia
              </h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  Mi pasión por la programación comenzó hace más de 3 años, cuando descubrí 
                  el poder transformador de la tecnología. Desde entonces, he dedicado mi 
                  carrera a dominar tanto el frontend como el backend del desarrollo web.
                </p>
                <p>
                  Me especializo en crear aplicaciones web modernas y escalables, utilizando 
                  las últimas tecnologías y mejores prácticas de la industria. Mi enfoque 
                  siempre está en entregar código limpio, mantenible y centrado en el usuario.
                </p>
                <p>
                  Cuando no estoy programando, disfruto aprendiendo nuevas tecnologías, 
                  contribuyendo a proyectos open source y mentoreando a otros desarrolladores 
                  que están comenzando su camino en la programación.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                <div className="text-gray-700">Proyectos Completados</div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">3+</div>
                <div className="text-gray-700">Años de Experiencia</div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-gray-900 text-center mb-8">
              Habilidades Técnicas
            </h3>
            
            {Object.entries(skillCategories).map(([category, config]) => {
              const categorySkills = getSkillsByCategory(category);
              const IconComponent = config.icon;
              
              return (
                <div key={category} className="bg-gray-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <IconComponent className={`${config.color} mr-3`} size={24} />
                    <h4 className="text-lg font-semibold text-gray-900">{config.title}</h4>
                  </div>
                  
                  <div className="space-y-3">
                    {categorySkills.map((skill) => (
                      <div key={skill.name} className="flex items-center justify-between">
                        <span className="text-gray-700 font-medium">{skill.name}</span>
                        <div className="flex items-center space-x-3">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all duration-1000 ${
                                config.color.includes('blue') ? 'bg-blue-600' :
                                config.color.includes('green') ? 'bg-green-600' :
                                config.color.includes('purple') ? 'bg-purple-600' :
                                'bg-orange-600'
                              }`}
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-500 w-8">{skill.level}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;