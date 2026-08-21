-- Base de datos para el CRUD de Personas
-- Ejecutar este script en MySQL antes de levantar el backend

CREATE DATABASE IF NOT EXISTS db_personas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE db_personas;

CREATE TABLE IF NOT EXISTS `persona` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `identificacion` VARCHAR(50) NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `apellido` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `telefono` VARCHAR(20) DEFAULT NULL,
  `direccion` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_identificacion` (`identificacion`),
  UNIQUE KEY `uq_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Datos de prueba
INSERT INTO persona (identificacion, nombre, apellido, email, telefono, direccion)
VALUES
  ('1001', 'Carlos', 'Ramírez', 'carlos.ramirez@example.com', '3001111111', 'Calle 10 #5-20'),
  ('1002', 'María',  'Gómez',   'maria.gomez@example.com',    '3002222222', 'Carrera 15 #8-30'),
  ('1003', 'Andrés', 'López',   'andres.lopez@example.com',   NULL,          NULL);
