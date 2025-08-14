import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const BuscarPage: React.FC = () => {
  const [filtros, setFiltros] = useState({
    busqueda: '',
    tipo: '',
    tamaño: '',
    edad: '',
    ubicacion: '',
    buenoCon: '',
  });

  const animales = [
    {
      id: 1,
      nombre: 'Luna',
      tipo: 'Perro',
      raza: 'Golden Retriever',
      edad: 3,
      tamaño: 'Grande',
      descripcion: 'Luna es una perra muy cariñosa y juguetona. Le encanta correr en el parque y jugar con niños.',
      foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
      ubicacion: 'Buenos Aires',
      buenoCon: ['niños', 'otros animales'],
      esterilizado: true,
      vacunado: true,
    },
    {
      id: 2,
      nombre: 'Milo',
      tipo: 'Gato',
      raza: 'Siamés',
      edad: 2,
      tamaño: 'Mediano',
      descripcion: 'Milo es un gato muy inteligente y cariñoso. Le gusta observar por la ventana y ronronear.',
      foto: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400',
      ubicacion: 'Córdoba',
      buenoCon: ['niños'],
      esterilizado: true,
      vacunado: true,
    },
    {
      id: 3,
      nombre: 'Max',
      tipo: 'Perro',
      raza: 'Pastor Alemán',
      edad: 4,
      tamaño: 'Grande',
      descripcion: 'Max es un perro muy leal y protector. Necesita una familia con experiencia en perros grandes.',
      foto: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400',
      ubicacion: 'La Plata',
      buenoCon: ['otros animales'],
      esterilizado: true,
      vacunado: true,
    },
    {
      id: 4,
      nombre: 'Bella',
      tipo: 'Perro',
      raza: 'Labrador Mix',
      edad: 5,
      tamaño: 'Mediano',
      descripcion: 'Bella está en recuperación pero es muy dulce y cariñosa.',
      foto: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
      ubicacion: 'Rosario',
      buenoCon: ['niños', 'otros animales'],
      esterilizado: true,
      vacunado: true,
    },
    {
      id: 5,
      nombre: 'Whiskers',
      tipo: 'Gato',
      raza: 'Doméstico',
      edad: 1,
      tamaño: 'Pequeño',
      descripcion: 'Whiskers es un gatito juguetón que busca una familia amorosa.',
      foto: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400',
      ubicacion: 'Buenos Aires',
      buenoCon: ['niños'],
      esterilizado: false,
      vacunado: true,
    },
    {
      id: 6,
      nombre: 'Thor',
      tipo: 'Perro',
      raza: 'Husky',
      edad: 3,
      tamaño: 'Grande',
      descripcion: 'Thor es un perro muy activo que necesita mucho ejercicio y espacio.',
      foto: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400',
      ubicacion: 'Mendoza',
      buenoCon: ['otros animales'],
      esterilizado: true,
      vacunado: true,
    },
  ];

  const handleFiltroChange = (campo: string, valor: string) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const animalesFiltrados = animales.filter(animal => {
    const coincideBusqueda = !filtros.busqueda || 
      animal.nombre.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      animal.raza.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      animal.descripcion.toLowerCase().includes(filtros.busqueda.toLowerCase());
    
    const coincideTipo = !filtros.tipo || animal.tipo === filtros.tipo;
    const coincideTamaño = !filtros.tamaño || animal.tamaño === filtros.tamaño;
    const coincideEdad = !filtros.edad || 
      (filtros.edad === 'cachorro' && animal.edad <= 1) ||
      (filtros.edad === 'joven' && animal.edad > 1 && animal.edad <= 3) ||
      (filtros.edad === 'adulto' && animal.edad > 3);
    const coincideUbicacion = !filtros.ubicacion || 
      animal.ubicacion.toLowerCase().includes(filtros.ubicacion.toLowerCase());
    const coincideBuenoCon = !filtros.buenoCon || 
      animal.buenoCon.includes(filtros.buenoCon);

    return coincideBusqueda && coincideTipo && coincideTamaño && coincideEdad && 
           coincideUbicacion && coincideBuenoCon;
  });

  const limpiarFiltros = () => {
    setFiltros({
      busqueda: '',
      tipo: '',
      tamaño: '',
      edad: '',
      ubicacion: '',
      buenoCon: '',
    });
  };

  return (
    <>
      <Head>
        <title>Buscar Animales - Garritas</title>
        <meta name="description" content="Encuentra tu compañero perfecto usando nuestros filtros de búsqueda avanzada" />
      </Head>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Buscar tu Compañero Perfecto
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Usa nuestros filtros para encontrar exactamente el tipo de animal que estás buscando.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar de Filtros */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Filtros</h2>
                  <button
                    onClick={limpiarFiltros}
                    className="text-sm text-green-600 hover:text-green-700"
                  >
                    Limpiar todo
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Búsqueda por texto */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Buscar por nombre o raza
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: Luna, Golden Retriever..."
                      value={filtros.busqueda}
                      onChange={(e) => handleFiltroChange('busqueda', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  {/* Tipo */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                    <select
                      value={filtros.tipo}
                      onChange={(e) => handleFiltroChange('tipo', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Todos</option>
                      <option value="Perro">Perros</option>
                      <option value="Gato">Gatos</option>
                    </select>
                  </div>

                  {/* Tamaño */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tamaño</label>
                    <select
                      value={filtros.tamaño}
                      onChange={(e) => handleFiltroChange('tamaño', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Todos</option>
                      <option value="Pequeño">Pequeño</option>
                      <option value="Mediano">Mediano</option>
                      <option value="Grande">Grande</option>
                    </select>
                  </div>

                  {/* Edad */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Edad</label>
                    <select
                      value={filtros.edad}
                      onChange={(e) => handleFiltroChange('edad', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Todas</option>
                      <option value="cachorro">Cachorro (0-1 año)</option>
                      <option value="joven">Joven (1-3 años)</option>
                      <option value="adulto">Adulto (3+ años)</option>
                    </select>
                  </div>

                  {/* Ubicación */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ubicación</label>
                    <input
                      type="text"
                      placeholder="Ciudad o provincia"
                      value={filtros.ubicacion}
                      onChange={(e) => handleFiltroChange('ubicacion', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  {/* Bueno con */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bueno con</label>
                    <select
                      value={filtros.buenoCon}
                      onChange={(e) => handleFiltroChange('buenoCon', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Cualquiera</option>
                      <option value="niños">Niños</option>
                      <option value="otros animales">Otros animales</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Resultados */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <p className="text-gray-600">
                  Se encontraron <span className="font-semibold">{animalesFiltrados.length}</span> animales
                </p>
              </div>

              {animalesFiltrados.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No se encontraron resultados
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Intenta ajustar tus filtros para encontrar más animales
                  </p>
                  <button
                    onClick={limpiarFiltros}
                    className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                  >
                    Limpiar filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {animalesFiltrados.map((animal) => (
                    <div key={animal.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      <div className="aspect-w-16 aspect-h-12">
                        <img
                          src={animal.foto}
                          alt={animal.nombre}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{animal.nombre}</h3>
                          <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                            {animal.tipo}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-2">
                          {animal.raza} • {animal.edad} {animal.edad === 1 ? 'año' : 'años'} • {animal.tamaño}
                        </p>
                        <p className="text-gray-700 mb-3 text-sm line-clamp-2">
                          {animal.descripcion}
                        </p>
                        
                        <div className="flex items-center text-sm text-gray-500 mb-3">
                          <span className="mr-1">📍</span>
                          {animal.ubicacion}
                        </div>

                        <div className="flex flex-wrap gap-1 mb-4">
                          {animal.esterilizado && (
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                              Esterilizado
                            </span>
                          )}
                          {animal.vacunado && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              Vacunado
                            </span>
                          )}
                          {animal.buenoCon.includes('niños') && (
                            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                              Bueno con niños
                            </span>
                          )}
                        </div>

                        <div className="flex space-x-3">
                          <Link
                            href={`/animales/${animal.id}`}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg transition-colors duration-200"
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
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BuscarPage; 