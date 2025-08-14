import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const DonacionesPage: React.FC = () => {
  const animalesNecesitados = [
    {
      id: 1,
      nombre: 'Bella',
      tipo: 'Perro',
      raza: 'Labrador Mix',
      necesidad: 'Cirugía de cadera',
      descripcion: 'Bella necesita una cirugía de cadera para poder caminar sin dolor. Es una perra muy dulce que merece una segunda oportunidad.',
      foto: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
      metaDonacion: 15000,
      recaudado: 3500,
      ubicacion: 'Rosario, Argentina',
    },
    {
      id: 2,
      nombre: 'Coco',
      tipo: 'Gato',
      raza: 'Persa',
      necesidad: 'Tratamiento renal',
      descripcion: 'Coco necesita tratamiento para problemas renales. Es un gato muy tranquilo y cariñoso, perfecto para personas mayores.',
      foto: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400',
      metaDonacion: 8000,
      recaudado: 1200,
      ubicacion: 'Mendoza, Argentina',
    },
    {
      id: 3,
      nombre: 'Rocky',
      tipo: 'Perro',
      raza: 'Mestizo',
      necesidad: 'Vacunas y desparasitación',
      descripcion: 'Rocky fue rescatado de la calle y necesita completar su esquema de vacunación y tratamiento antiparasitario.',
      foto: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400',
      metaDonacion: 2500,
      recaudado: 800,
      ubicacion: 'Tucumán, Argentina',
    },
  ];

  const calcularPorcentaje = (recaudado: number, meta: number) => {
    return Math.round((recaudado / meta) * 100);
  };

  return (
    <>
      <Head>
        <title>Donaciones - Garritas</title>
        <meta name="description" content="Ayuda a cubrir gastos médicos y de cuidado para animales que necesitan atención especial" />
      </Head>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Donaciones para Animales
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tu ayuda puede marcar la diferencia en la vida de estos animales que necesitan atención médica urgente. 
              Cada donación, sin importar el monto, es un paso hacia su recuperación.
            </p>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">$127,500</div>
              <div className="text-gray-600">Total Recaudado</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">45</div>
              <div className="text-gray-600">Animales Ayudados</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">238</div>
              <div className="text-gray-600">Donantes Activos</div>
            </div>
          </div>

          {/* Casos Urgentes */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Casos Urgentes que Necesitan Tu Ayuda
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {animalesNecesitados.map((animal) => {
                const porcentaje = calcularPorcentaje(animal.recaudado, animal.metaDonacion);
                
                return (
                  <div key={animal.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="aspect-w-16 aspect-h-12">
                      <img
                        src={animal.foto}
                        alt={animal.nombre}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-semibold text-gray-900">{animal.nombre}</h3>
                        <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                          Urgente
                        </span>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-2">
                        {animal.raza} • {animal.necesidad}
                      </p>
                      
                      <p className="text-gray-700 mb-4 text-sm">
                        {animal.descripcion}
                      </p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>Progreso</span>
                          <span>{porcentaje}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(porcentaje, 100)}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600 mt-2">
                          <span>${animal.recaudado.toLocaleString()}</span>
                          <span>${animal.metaDonacion.toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-500 mb-4">
                        <span className="mr-1">📍</span>
                        {animal.ubicacion}
                      </div>
                      
                      <div className="space-y-2">
                        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                          💚 Donar Ahora
                        </button>
                        <Link
                          href={`/animales/${animal.id}`}
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors duration-200 text-center block"
                        >
                          Ver Más Detalles
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formas de Donar */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Formas de Ayudar
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 border border-gray-200 rounded-lg">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-lg font-semibold mb-2">Donación Monetaria</h3>
                <p className="text-gray-600 text-sm">
                  Contribuye directamente a los gastos médicos y de cuidado
                </p>
              </div>
              
              <div className="text-center p-6 border border-gray-200 rounded-lg">
                <div className="text-4xl mb-4">🏥</div>
                <h3 className="text-lg font-semibold mb-2">Servicios Veterinarios</h3>
                <p className="text-gray-600 text-sm">
                  Si eres veterinario, puedes ofrecer consultas o tratamientos
                </p>
              </div>
              
              <div className="text-4xl mb-4 text-center p-6 border border-gray-200 rounded-lg">
                <div className="text-4xl mb-4">🎁</div>
                <h3 className="text-lg font-semibold mb-2">Donación en Especie</h3>
                <p className="text-gray-600 text-sm">
                  Alimento, medicamentos, mantas y otros suministros
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">
                ¿Quieres Hacer una Donación General?
              </h2>
              <p className="text-xl mb-6 text-green-100">
                Tu donación nos ayuda a rescatar, cuidar y encontrar hogares para más animales necesitados.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-green-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                  💚 Donación Única
                </button>
                <button className="bg-green-800 hover:bg-green-900 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                  🔄 Donación Mensual
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DonacionesPage; 