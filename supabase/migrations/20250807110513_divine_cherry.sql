/*
  # Dados de exemplo para desenvolvimento

  Insere dados de exemplo para testar a aplicação:
  - Utilizadores (clientes e profissionais)
  - Salões com serviços
  - Reservas de exemplo
  - Avaliações
*/

-- Inserir utilizadores de exemplo
INSERT INTO users (id, email, name, phone, role) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'maria.silva@email.com', 'Maria Silva', '+351 912 345 678', 'client'),
  ('550e8400-e29b-41d4-a716-446655440002', 'joao.costa@email.com', 'João Costa', '+351 913 456 789', 'client'),
  ('550e8400-e29b-41d4-a716-446655440003', 'ana.rodrigues@email.com', 'Ana Rodrigues', '+351 914 567 890', 'client'),
  ('550e8400-e29b-41d4-a716-446655440004', 'sofia.mendes@belezanatural.pt', 'Sofia Mendes', '+351 21 123 4567', 'professional'),
  ('550e8400-e29b-41d4-a716-446655440005', 'ricardo.alves@esteticamoderna.pt', 'Ricardo Alves', '+351 22 456 7890', 'professional');

-- Inserir salões de exemplo
INSERT INTO salons (id, owner_id, name, description, images, address, city, phone, email, rating, review_count, categories, amenities, languages, opening_hours, is_verified, is_premium) VALUES
  (
    '660e8400-e29b-41d4-a716-446655440001',
    '550e8400-e29b-41d4-a716-446655440004',
    'Beleza Natural Studio',
    'Um salão moderno e acolhedor no coração de Lisboa, especializado em cortes contemporâneos e tratamentos de beleza personalizados.',
    ARRAY['https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'],
    'Rua do Chiado, 123, Lisboa',
    'Lisboa',
    '+351 21 123 4567',
    'info@belezanatural.pt',
    4.9,
    124,
    ARRAY['Cabeleireiro', 'Estética', 'Tratamentos'],
    ARRAY['Wi-Fi Gratuito', 'Ar Condicionado', 'Música Ambiente', 'Bebidas Grátis'],
    ARRAY['Português', 'Inglês'],
    '{"monday": {"isOpen": true, "openTime": "09:00", "closeTime": "19:00"}, "tuesday": {"isOpen": true, "openTime": "09:00", "closeTime": "19:00"}, "wednesday": {"isOpen": true, "openTime": "09:00", "closeTime": "19:00"}, "thursday": {"isOpen": true, "openTime": "09:00", "closeTime": "19:00"}, "friday": {"isOpen": true, "openTime": "09:00", "closeTime": "20:00"}, "saturday": {"isOpen": true, "openTime": "09:00", "closeTime": "18:00"}, "sunday": {"isOpen": false}}',
    true,
    true
  ),
  (
    '660e8400-e29b-41d4-a716-446655440002',
    '550e8400-e29b-41d4-a716-446655440005',
    'Estética Moderna',
    'Instituto de beleza especializado em tratamentos faciais e corporais com as mais recentes tecnologias.',
    ARRAY['https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'],
    'Rua de Cedofeita, 456, Porto',
    'Porto',
    '+351 22 456 7890',
    'info@esteticamoderna.pt',
    4.8,
    89,
    ARRAY['Estética', 'Spa', 'Tratamentos'],
    ARRAY['Wi-Fi Gratuito', 'Ar Condicionado', 'Estacionamento'],
    ARRAY['Português', 'Inglês', 'Francês'],
    '{"monday": {"isOpen": true, "openTime": "10:00", "closeTime": "19:00"}, "tuesday": {"isOpen": true, "openTime": "10:00", "closeTime": "19:00"}, "wednesday": {"isOpen": true, "openTime": "10:00", "closeTime": "19:00"}, "thursday": {"isOpen": true, "openTime": "10:00", "closeTime": "19:00"}, "friday": {"isOpen": true, "openTime": "10:00", "closeTime": "20:00"}, "saturday": {"isOpen": true, "openTime": "09:00", "closeTime": "17:00"}, "sunday": {"isOpen": false}}',
    true,
    false
  );

-- Inserir serviços
INSERT INTO services (salon_id, name, description, duration, price, category, is_popular) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Corte Feminino', 'Corte personalizado com consulta de estilo', 60, 35.00, 'Cabelo', true),
  ('660e8400-e29b-41d4-a716-446655440001', 'Coloração Completa', 'Coloração profissional com produtos premium', 120, 65.00, 'Cabelo', true),
  ('660e8400-e29b-41d4-a716-446655440001', 'Tratamento Capilar', 'Hidratação profunda e reparação', 45, 25.00, 'Cabelo', false),
  ('660e8400-e29b-41d4-a716-446655440002', 'Limpeza Facial', 'Limpeza profunda com extração', 90, 45.00, 'Estética', true),
  ('660e8400-e29b-41d4-a716-446655440002', 'Massagem Relaxante', 'Massagem corporal completa', 60, 50.00, 'Spa', true),
  ('660e8400-e29b-41d4-a716-446655440002', 'Depilação Pernas', 'Depilação completa das pernas', 30, 20.00, 'Estética', false);

-- Inserir membros da equipa
INSERT INTO staff (salon_id, name, specialties, experience, rating) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Sofia Mendes', ARRAY['Corte', 'Coloração'], 8, 4.9),
  ('660e8400-e29b-41d4-a716-446655440001', 'Carlos Santos', ARRAY['Corte Masculino', 'Barba'], 5, 4.8),
  ('660e8400-e29b-41d4-a716-446655440002', 'Ricardo Alves', ARRAY['Estética', 'Tratamentos Faciais'], 6, 4.8),
  ('660e8400-e29b-41d4-a716-446655440002', 'Patrícia Lima', ARRAY['Massagem', 'Spa'], 4, 4.7);

-- Inserir subscrições
INSERT INTO subscriptions (salon_id, plan, status) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'premium', 'active'),
  ('660e8400-e29b-41d4-a716-446655440002', 'professional', 'active');

-- Inserir algumas reservas de exemplo
INSERT INTO bookings (user_id, salon_id, staff_id, service_ids, booking_date, start_time, end_time, status, total_price) VALUES
  (
    '550e8400-e29b-41d4-a716-446655440001',
    '660e8400-e29b-41d4-a716-446655440001',
    (SELECT id FROM staff WHERE salon_id = '660e8400-e29b-41d4-a716-446655440001' LIMIT 1),
    ARRAY[(SELECT id FROM services WHERE salon_id = '660e8400-e29b-41d4-a716-446655440001' AND name = 'Corte Feminino')],
    CURRENT_DATE + INTERVAL '2 days',
    '14:30',
    '15:30',
    'confirmed',
    35.00
  ),
  (
    '550e8400-e29b-41d4-a716-446655440002',
    '660e8400-e29b-41d4-a716-446655440002',
    (SELECT id FROM staff WHERE salon_id = '660e8400-e29b-41d4-a716-446655440002' LIMIT 1),
    ARRAY[(SELECT id FROM services WHERE salon_id = '660e8400-e29b-41d4-a716-446655440002' AND name = 'Limpeza Facial')],
    CURRENT_DATE + INTERVAL '1 day',
    '16:00',
    '17:30',
    'pending',
    45.00
  );

-- Inserir algumas avaliações
INSERT INTO reviews (user_id, salon_id, booking_id, rating, comment) VALUES
  (
    '550e8400-e29b-41d4-a716-446655440003',
    '660e8400-e29b-41d4-a716-446655440001',
    (SELECT id FROM bookings WHERE salon_id = '660e8400-e29b-41d4-a716-446655440001' LIMIT 1),
    5,
    'Experiência fantástica! A Sofia é uma profissional incrível e o ambiente do salão é muito acolhedor. Recomendo vivamente!'
  );