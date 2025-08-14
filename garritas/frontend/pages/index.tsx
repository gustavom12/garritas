import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const HomePage: React.FC = () => {
  const features = [
    {
      title: 'Adopciones',
      description: 'Encuentra tu compañero perfecto entre cientos de animales que buscan un hogar lleno de amor.',
      href: '/adoptar',
      emoji: '❤️',
    },
    {
      title: 'Donaciones',
      description: 'Ayuda a cubrir gastos médicos y de cuidado para animales que necesitan atención especial.',
      href: '/donaciones',
      emoji: '🤲',
    },
    {
      title: 'Búsqueda',
      description: 'Usa nuestros filtros avanzados para encontrar exactamente el tipo de animal que buscas.',
      href: '/buscar',
      emoji: '🔍',
    },
  ];

  const stats = [
    { number: '500+', label: 'Animales Rescatados' },
    { number: '350+', label: 'Adopciones Exitosas' },
    { number: '50+', label: 'Familias Voluntarias' },
    { number: '24/7', label: 'Atención Disponible' },
  ];

  return (
    <>
      <Head>
        <title>Garritas - Plataforma de Adopción y Cuidado Animal</title>
        <meta name="description" content="Conectamos animales que necesitan hogar con familias que pueden brindarles amor. Adopciones, donaciones y cuidado responsable." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden min-h-screen flex items-center">
        {/* Background Images */}
        <div className="absolute inset-0">
          {/* Main background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50/95 to-primary-100/95 z-10"></div>
          
          {/* Dog photos as background */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-4 h-full">
              <div className="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                  alt="Golden Retriever" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                  alt="Happy dog" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                  alt="Cute puppy" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                  alt="Labrador" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          {/* Floating dog photos */}
          <div className="absolute top-10 left-10 w-24 h-24 rounded-full overflow-hidden shadow-xl opacity-80 animate-float">
            <img 
              src="https://images.unsplash.com/photo-1561037404-61cd46aa615b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
              alt="Cute dog" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="absolute top-20 right-16 w-32 h-32 rounded-full overflow-hidden shadow-xl opacity-70 animate-float-delayed">
            <img 
              src="https://images.unsplash.com/photo-1574158622682-e40e69881006?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
              alt="Happy dog" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="absolute bottom-20 left-20 w-28 h-28 rounded-full overflow-hidden shadow-xl opacity-75 animate-float-slow">
            <img 
              src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
              alt="Golden dog" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="absolute bottom-32 right-10 w-20 h-20 rounded-full overflow-hidden shadow-xl opacity-60 animate-float">
            <img 
              src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
              alt="Cute puppy" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="mb-8">
              {/* Decorative element */}
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/90 rounded-full shadow-lg mb-6 backdrop-blur-sm">
                <span className="text-4xl">🐾</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 drop-shadow-sm">
                Conectando{' '}
                <span className="text-gradient">corazones</span>
                <br />
                con{' '}
                <span className="text-gradient">patitas</span>
              </h1>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 max-w-3xl mx-auto shadow-lg">
                <p className="text-xl text-gray-700 leading-relaxed">
                  Cada animal merece una segunda oportunidad. Únete a nuestra misión de crear 
                  vínculos especiales entre mascotas y familias que les brinden todo el amor que necesitan.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
               <Link href="/adoptar" className="bg-gradient-primary hover:opacity-90 hover:scale-105 text-white font-medium py-4 px-10 rounded-xl transition-all duration-300 inline-flex items-center justify-center shadow-xl backdrop-blur-sm">
                 <span className="mr-3 text-xl">❤️</span>
                 <span className="text-lg">Quiero Adoptar</span>
                 <span className="ml-3 text-xl">→</span>
               </Link>
               <Link href="/donaciones" className="bg-gradient-accent hover:opacity-90 hover:scale-105 text-white font-medium py-4 px-10 rounded-xl transition-all duration-300 inline-flex items-center justify-center shadow-xl backdrop-blur-sm">
                 <span className="mr-3 text-xl">🤲</span>
                 <span className="text-lg">Hacer Donación</span>
               </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Cómo podemos ayudarte?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ofrecemos diferentes formas de participar en nuestra misión de bienestar animal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={feature.title} className="group">
                <Link href={feature.href}>
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300 p-8 text-center h-full">
                                         <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                       <span className="text-3xl">{feature.emoji}</span>
                     </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                                         <div className="mt-6 inline-flex items-center text-primary-600 font-medium group-hover:text-primary-700">
                       Explorar
                       <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                     </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestro Impacto
            </h2>
            <p className="text-xl text-gray-600">
              Juntos estamos haciendo la diferencia
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
                             <div key={stat.label} className="text-center">
                 <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                   {stat.number}
                 </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              ¿Listo para cambiar una vida?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Cada adopción es una nueva historia de amor. Cada donación es una vida salvada. 
              Únete a nuestra comunidad y sé parte del cambio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/adoptar" className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center shadow-lg">
                <span className="mr-2">❤️</span>
                Ver Animales
              </Link>
              <Link href="/admin/animals/new" className="bg-primary-800 hover:bg-primary-900 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center shadow-lg">
                <span className="mr-2">🐾</span>
                Registrar Animal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage; 