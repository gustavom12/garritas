-- Datos de ejemplo para la plataforma Garritas
-- Este archivo se ejecuta automáticamente cuando se crea la base de datos

-- Insertar animales de ejemplo
INSERT INTO animals (
  id, name, type, breed, age, size, color, description, photo_url, status, 
  location, contact_info, is_sterilized, is_vaccinated, good_with_kids, 
  good_with_animals, needs_donations, donation_goal, donation_raised, created_at, updated_at
) VALUES 
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Luna',
  'dog',
  'Golden Retriever',
  3,
  'large',
  'Dorado',
  'Luna es una perra muy cariñosa y juguetona. Le encanta correr en el parque y jugar con niños. Está buscando una familia que le brinde mucho amor y ejercicio diario.',
  'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500',
  'available',
  'Buenos Aires, Argentina',
  'WhatsApp: +54 9 11 1234-5678',
  true,
  true,
  true,
  true,
  false,
  0,
  0,
  NOW(),
  NOW()
),
(
  'b2c3d4e5-f6g7-8901-bcde-f23456789012',
  'Milo',
  'cat',
  'Siamés',
  2,
  'medium',
  'Crema y marrón',
  'Milo es un gato muy inteligente y cariñoso. Le gusta observar por la ventana y ronronear en el regazo de sus humanos. Perfecto para apartamentos.',
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500',
  'available',
  'Córdoba, Argentina',
  'Email: adopciones@garritas.org',
  true,
  true,
  true,
  false,
  false,
  0,
  0,
  NOW(),
  NOW()
),
(
  'c3d4e5f6-g7h8-9012-cdef-345678901234',
  'Bella',
  'dog',
  'Labrador Mix',
  5,
  'medium',
  'Negro',
  'Bella necesita una cirugía de cadera para poder caminar sin dolor. Es una perra muy dulce que merece una segunda oportunidad.',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500',
  'medical_care',
  'Rosario, Argentina',
  'Tel: +54 341 123-4567',
  true,
  true,
  true,
  true,
  true,
  15000.00,
  3500.00,
  NOW(),
  NOW()
),
(
  'd4e5f6g7-h8i9-0123-defg-456789012345',
  'Max',
  'dog',
  'Pastor Alemán',
  4,
  'large',
  'Negro y marrón',
  'Max es un perro muy leal y protector. Necesita una familia con experiencia en perros grandes. Excelente guardián.',
  'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=500',
  'available',
  'La Plata, Argentina',
  'WhatsApp: +54 221 987-6543',
  true,
  true,
  false,
  true,
  false,
  0,
  0,
  NOW(),
  NOW()
),
(
  'e5f6g7h8-i9j0-1234-efgh-567890123456',
  'Coco',
  'cat',
  'Persa',
  6,
  'small',
  'Blanco',
  'Coco necesita tratamiento para problemas renales. Es un gato muy tranquilo y cariñoso, perfecto para personas mayores.',
  'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=500',
  'medical_care',
  'Mendoza, Argentina',
  'Email: cuidados@garritas.org',
  true,
  true,
  true,
  true,
  true,
  8000.00,
  1200.00,
  NOW(),
  NOW()
);

-- Insertar algunas donaciones de ejemplo
INSERT INTO donations (
  id, amount, donor_name, donor_email, message, status, animal_id, created_at
) VALUES 
(
  'don1-2345-6789-abcd-ef1234567890',
  2000.00,
  'María González',
  'maria@email.com',
  'Espero que Bella se recupere pronto. ¡Mucha fuerza!',
  'completed',
  'c3d4e5f6-g7h8-9012-cdef-345678901234',
  NOW()
),
(
  'don2-3456-789a-bcde-f23456789012',
  1500.00,
  'Juan Pérez',
  'juan@email.com',
  'Para ayudar con los gastos médicos de Bella',
  'completed',
  'c3d4e5f6-g7h8-9012-cdef-345678901234',
  NOW()
),
(
  'don3-4567-89ab-cdef-345678901234',
  1200.00,
  'Ana Rodriguez',
  'ana@email.com',
  'Coco merece una vida feliz y saludable',
  'completed',
  'e5f6g7h8-i9j0-1234-efgh-567890123456',
  NOW()
);

-- Insertar algunas aplicaciones de ejemplo
INSERT INTO applications (
  id, type, status, applicant_name, applicant_email, applicant_phone, 
  address, age, reason, housing_type, has_yard, animal_id, created_at, updated_at
) VALUES 
(
  'app1-2345-6789-abcd-ef1234567890',
  'adoption',
  'pending',
  'Carlos Mendoza',
  'carlos@email.com',
  '+54 9 11 9876-5432',
  'Av. Libertador 1234, CABA',
  32,
  'Quiero brindarle un hogar lleno de amor a Luna. Tengo experiencia con perros grandes.',
  'Casa',
  true,
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  NOW(),
  NOW()
),
(
  'app2-3456-789a-bcde-f23456789012',
  'adoption',
  'approved',
  'Sofía López',
  'sofia@email.com',
  '+54 351 123-4567',
  'Calle San Martín 567, Córdoba',
  28,
  'Vivo sola y creo que Milo sería el compañero perfecto para mí.',
  'Departamento',
  false,
  'b2c3d4e5-f6g7-8901-bcde-f23456789012',
  NOW(),
  NOW()
),
(
  'app3-4567-89ab-cdef-345678901234',
  'transit',
  'pending',
  'Roberto Silva',
  'roberto@email.com',
  '+54 221 456-7890',
  'Calle 50 y 10, La Plata',
  45,
  'Puedo cuidar a Max temporalmente mientras encuentra su familia definitiva.',
  'Casa',
  true,
  'd4e5f6g7-h8i9-0123-defg-456789012345',
  NOW(),
  NOW()
); 