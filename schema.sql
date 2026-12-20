-- schema.sql: skapar hela databasen för GameZone.
-- Körs på en TOM databas. Kör den inte om på en databas som redan har data.

CREATE DATABASE IF NOT EXISTS webshop DEFAULT CHARACTER SET utf8mb4;
USE webshop;

-- Användare. role är "customer" som standard, och "admin" för administratörer.
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'customer'
);

-- Produkter i butiken.
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price INT NOT NULL,
  image VARCHAR(255) NOT NULL
);

-- En rad per beställning.
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  customer_name VARCHAR(100) NOT NULL,
  address VARCHAR(255) NOT NULL,
  zip VARCHAR(20) NOT NULL,
  city VARCHAR(100) NOT NULL,
  total INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- En rad per produkt i en beställning.
-- Namn och pris sparas på raden, så att gamla ordrar inte ändras när produkten ändras.
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(100) NOT NULL,
  price INT NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id)
);

-- Startprodukter.
INSERT INTO products (name, price, image) VALUES
  ('Gamingmus', 499, '/images/mus.jpg'),
  ('Mekaniskt tangentbord', 999, '/images/tangentbord.jpg'),
  ('Gaming-headset', 799, '/images/headset.jpg'),
  ('Musmatta XL', 249, '/images/musmatta.jpg'),
  ('Gamingstol', 2499, '/images/stol.jpg'),
  ('Handkontroll', 599, '/images/kontroll.jpg');

-- Gör ett konto till admin (registrera kontot i appen först):
-- UPDATE users SET role = 'admin' WHERE email = 'din@epost.se';