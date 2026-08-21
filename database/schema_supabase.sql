-- Script para Supabase (PostgreSQL) - pegar en SQL Editor y ejecutar (Run)
-- Equivalente al schema.sql de MySQL, adaptado a sintaxis Postgres.

CREATE TABLE IF NOT EXISTS persona (
  id             SERIAL PRIMARY KEY,
  identificacion VARCHAR(50)  NOT NULL UNIQUE,
  nombre         VARCHAR(100) NOT NULL,
  apellido       VARCHAR(100) NOT NULL,
  email          VARCHAR(100) NOT NULL UNIQUE,
  telefono       VARCHAR(20),
  direccion      VARCHAR(255)
);

-- Datos de prueba
INSERT INTO persona (identificacion, nombre, apellido, email, telefono, direccion)
VALUES
  ('1001', 'Carlos', 'Ramírez', 'carlos.ramirez@example.com', '3001111111', 'Calle 10 #5-20'),
  ('1002', 'María',  'Gómez',   'maria.gomez@example.com',    '3002222222', 'Carrera 15 #8-30'),
  ('1003', 'Andrés', 'López',   'andres.lopez@example.com',   NULL,          NULL)
ON CONFLICT (identificacion) DO NOTHING;

/*
  Diferencias frente a MySQL (útiles para la sustentación):
  - AUTO_INCREMENT -> SERIAL (Postgres crea una secuencia automática)
  - No hay ENGINE ni CHARSET: Postgres usa UTF-8 por defecto en todo el proyecto
  - `UNIQUE KEY nombre (columna)` -> se declara UNIQUE directo en la columna
  - Backticks (`) no existen en Postgres; los identificadores van sin comillas
    o con comillas dobles (") si se necesitan mayúsculas/espacios
  - ON CONFLICT ... DO NOTHING evita error si vuelves a correr el script
*/
