import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const AdminPage: React.FC = () => {
  const stats = [
    { label: 'Total Animales', value: '47', icon: '🐾', color: 'blue' },
    { label: 'En Adopción', value: '23', icon: '❤️', color: 'green' },
    { label: 'En Tránsito', value: '12', icon: '🏠', color: 'yellow' },
    { label: 'Necesitan Donaciones', value: '8', icon: '💰', color: 'red' },
  ];

  const recentAnimals = [
    { id: 1, name: 'Luna', type: 'Perro', status: 'Disponible', date: '2024-01-15' },
    { id: 2, name: 'Milo', type: 'Gato', status: 'En Adopción', date: '2024-01-14' },
    { id: 3, name: 'Max', type: 'Perro', status: 'Disponible', date: '2024-01-13' },
    { id: 4, name: 'Bella', type: 'Perro', status: 'Necesita Donación', date: '2024-01-12' },
  ];

  const recentApplications = [
    { id: 1, animal: 'Luna', applicant: 'Carlos Mendoza', type: 'Adopción', status: 'Pendiente' },
    { id: 2, animal: 'Milo', applicant: 'Sofía López', type: 'Adopción', status: 'Aprobada' },
    { id: 3, animal: 'Max', applicant: 'Roberto Silva', type: 'Tránsito', status: 'Pendiente' },
  ];

  return (
    <>
      <Head>
        <title>Panel de Administración - Garritas</title>
        <meta name="description" content="Panel de administración para gestionar animales, adopciones y donaciones" />
      </Head>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Panel de Administración</h1>
            <p className="text-gray-600">Gestiona animales, adopciones y donaciones desde aquí</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Link
              href="/admin/animals/new"
              className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-lg shadow-md transition-colors duration-200 text-center"
            >
              <div className="text-3xl mb-2">➕</div>
              <div className="font-semibold">Agregar Animal</div>
            </Link>
            
            <Link
              href="/admin/animals"
              className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-lg shadow-md transition-colors duration-200 text-center"
            >
              <div className="text-3xl mb-2">🐾</div>
              <div className="font-semibold">Gestionar Animales</div>
            </Link>
            
            <Link
              href="/admin/applications"
              className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-lg shadow-md transition-colors duration-200 text-center"
            >
              <div className="text-3xl mb-2">📝</div>
              <div className="font-semibold">Ver Aplicaciones</div>
            </Link>
            
            <Link
              href="/admin/donations"
              className="bg-yellow-600 hover:bg-yellow-700 text-white p-6 rounded-lg shadow-md transition-colors duration-200 text-center"
            >
              <div className="text-3xl mb-2">💰</div>
              <div className="font-semibold">Ver Donaciones</div>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center">
                  <div className="text-3xl mr-4">{stat.icon}</div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Animals */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Animales Recientes</h2>
                <Link
                  href="/admin/animals"
                  className="text-green-600 hover:text-green-700 text-sm font-medium"
                >
                  Ver todos
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentAnimals.map((animal) => (
                  <div key={animal.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{animal.name}</div>
                      <div className="text-sm text-gray-600">{animal.type} • {animal.date}</div>
                    </div>
                    <div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        animal.status === 'Disponible' ? 'bg-green-100 text-green-800' :
                        animal.status === 'En Adopción' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {animal.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Applications */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Aplicaciones Recientes</h2>
                <Link
                  href="/admin/applications"
                  className="text-green-600 hover:text-green-700 text-sm font-medium"
                >
                  Ver todas
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{app.applicant}</div>
                      <div className="text-sm text-gray-600">{app.type} • {app.animal}</div>
                    </div>
                    <div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        app.status === 'Aprobada' ? 'bg-green-100 text-green-800' :
                        app.status === 'Pendiente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Tips */}
          <div className="mt-8 bg-green-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-4">💡 Consejos Rápidos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-800">
              <div>• Actualiza regularmente las fotos de los animales</div>
              <div>• Responde rápidamente a las aplicaciones pendientes</div>
              <div>• Mantén actualizados los estados de salud</div>
              <div>• Revisa las donaciones pendientes diariamente</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminPage; 