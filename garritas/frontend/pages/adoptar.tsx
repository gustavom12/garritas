import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const AdoptarPage: React.FC = () => {
  const animales = [
    {
      id: 1,
      nombre: 'Luna',
      tipo: 'Perro',
      raza: 'Golden Retriever',
      edad: 3,
      descripcion: 'Luna es una perra muy cariñosa y juguetona. Le encanta correr en el parque y jugar con niños.',
      foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
      ubicacion: 'Buenos Aires, Argentina',
    },
    {
      id: 2,
      nombre: 'Milo',
      tipo: 'Gato',
      raza: 'Siamés',
      edad: 2,
      descripcion: 'Milo es un gato muy inteligente y cariñoso. Le gusta observar por la ventana y ronronear.',
      foto: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400',
      ubicacion: 'Córdoba, Argentina',
    },
    {
      id: 3,
      nombre: 'Max',
      tipo: 'Perro',
      raza: 'Pastor Alemán',
      edad: 4,
      descripcion: 'Max es un perro muy leal y protector. Necesita una familia con experiencia en perros grandes.',
      foto: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400',
      ubicacion: 'La Plata, Argentina',
    },
  ];

  return (
    <>
      <Head>
        <title>Adoptar - Garritas</title>
        <meta name="description" content="Encuentra tu compañero perfecto entre nuestros animales disponibles para adopción" />
      </Head>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Animales en Adopción
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Encuentra tu compañero perfecto entre nuestros amigos de cuatro patas que buscan un hogar lleno de amor.
            </p>
          </div>

          {/* Filtros */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option value="">Todos</option>
                  <option value="perro">Perros</option>
                  <option value="gato">Gatos</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tamaño</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option value="">Todos</option>
                  <option value="pequeño">Pequeño</option>
                  <option value="mediano">Mediano</option>
                  <option value="grande">Grande</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Edad</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option value="">Todas</option>
                  <option value="cachorro">Cachorro (0-1 año)</option>
                  <option value="joven">Joven (1-3 años)</option>
                  <option value="adulto">Adulto (3+ años)</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="w-full bg-gradient-primary hover:opacity-90 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 shadow-lg">
                  Buscar
                </button>
              </div>
            </div>
          </div>

          {/* Grid de Animales */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {animales.map((animal) => (
              <div key={animal.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={animal.foto}
                    alt={animal.nombre}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{animal.nombre}</h3>
                    <span className="bg-primary-100 text-primary-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                      {animal.tipo}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">
                    {animal.raza} • {animal.edad} {animal.edad === 1 ? 'año' : 'años'}
                  </p>
                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {animal.descripcion}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <span className="mr-1">📍</span>
                    {animal.ubicacion}
                  </div>
                  <div className="flex space-x-3">
                    <Link
                      href={`/animales/${animal.id}`}
                      className="flex-1 bg-gradient-primary hover:opacity-90 text-white text-center py-2 px-4 rounded-lg transition-all duration-200 shadow-lg"
                    >
                      Ver Detalles
                    </Link>
                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg transition-colors duration-200">
                      ❤️ Favorito
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <div className="bg-green-50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                ¿No encontraste lo que buscabas?
              </h2>
              <p className="text-gray-600 mb-6">
                Regístrate para recibir notificaciones cuando lleguen nuevos animales que coincidan con tus preferencias.
              </p>
              <button className="bg-gradient-primary hover:opacity-90 text-white font-medium py-3 px-8 rounded-lg transition-all duration-200 shadow-lg">
                Crear Alerta
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdoptarPage; 