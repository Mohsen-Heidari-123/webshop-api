# GameZone API

REST-API för en webshop med gamingprodukter. Byggt med Node.js, Express och MySQL, med inloggning via JWT.

## Funktioner

- CRUD för produkter (GET, POST, PUT, DELETE)
- Registrering och inloggning
- Lösenord krypteras med bcrypt
- Skyddade rutter: bara inloggade kan lägga till, ändra och ta bort produkter
- Databas: MySQL med parametriserade frågor (skydd mot SQL-injektion)

## Teknik

Node.js, Express 5, MySQL, mysql2, bcryptjs, jsonwebtoken, dotenv, cors

## Kom igång

1. Klona projektet och kör `npm install`
2. Skapa databasen och tabellerna (se nedan)
3. Skapa en `.env` i rotmappen:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ditt_lösenord
DB_NAME=webshop
JWT_SECRET=en_lång_slumpmässig_text
```

4. Starta med `npm run dev`. Servern körs på `http://localhost:3000`.

## Databas

```sql
CREATE DATABASE webshop DEFAULT CHARACTER SET utf8mb4;
USE webshop;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price INT NOT NULL,
  image VARCHAR(255)
);

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL
);
```

## Endpoints

| Metod | Url | Kräver inloggning | Beskrivning |
|---|---|---|---|
| GET | /products | Nej | Hämta alla produkter |
| GET | /products/:id | Nej | Hämta en produkt |
| POST | /products | Ja | Skapa produkt |
| PUT | /products/:id | Ja | Uppdatera produkt |
| DELETE | /products/:id | Ja | Ta bort produkt |
| POST | /auth/register | Nej | Registrera användare |
| POST | /auth/login | Nej | Logga in, får en token |

Skyddade anrop skickar token i headern: `Authorization: Bearer <token>`

## Projektstruktur

```
src/
├── controllers/   (logik för produkter och inloggning)
├── middleware/    (kontroll av JWT-token)
├── routes/        (vilka urls som finns)
├── db.js          (anslutning till MySQL)
└── server.js      (startar servern)
```