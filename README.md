# GameZone API

REST-API för webbshopen **GameZone**. Byggt med Node.js, Express och MySQL.

Frontend (React + TypeScript) finns här: [webshop-fullstack](https://github.com/Mohsen-Heidari-123/webshop-fullstack)

## Funktioner

- Produkter: lista, hämta, skapa, ändra och ta bort (skapa/ändra/ta bort kräver admin)
- Registrering och inloggning med lösenord som hashas (bcrypt) och JWT-token
- Roller: `customer` och `admin`
- Beställningar sparas i databasen med en transaktion (alla rader sparas, eller ingen)
- Priset räknas alltid ut på servern från databasen, aldrig från klienten
- Orderhistorik per användare
- Orderbekräftelse via e-post (valfritt, kräver SMTP-inställningar)

## Teknik

Node.js, Express 5, MySQL (mysql2), bcryptjs, jsonwebtoken, dotenv, cors, nodemailer

## Kom igång

Du behöver Node.js 20 eller senare och MySQL.

1. Installera paket:

   ```
   npm install
   ```

2. Skapa databasen. Kör filen `schema.sql` i MySQL.

3. Kopiera `.env.example` till `.env` och fyll i dina värden.

4. Starta servern:

   ```
   npm run dev
   ```

   API:t körs på `http://localhost:3000`.

5. Vill du ha ett admin-konto: registrera ett konto i appen och kör sedan i MySQL:

   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'din@epost.se';
   ```

## Endpoints

| Metod | Adress | Behörighet | Beskrivning |
|---|---|---|---|
| GET | `/products` | Alla | Lista produkter |
| GET | `/products/:id` | Alla | Hämta en produkt |
| POST | `/products` | Admin | Skapa produkt |
| PUT | `/products/:id` | Admin | Ändra produkt |
| DELETE | `/products/:id` | Admin | Ta bort produkt |
| POST | `/auth/register` | Alla | Skapa konto |
| POST | `/auth/login` | Alla | Logga in, ger JWT-token |
| POST | `/orders` | Inloggad | Lägg en beställning |
| GET | `/orders/my` | Inloggad | Mina beställningar |

Skyddade endpoints kräver headern `Authorization: Bearer <token>`.

## Projektstruktur

```
src/
  server.js          startar Express
  db.js              kopplingen till MySQL
  routes/            adresser (products, auth, orders)
  controllers/       logiken bakom varje adress
  middleware/        requireAuth och requireAdmin
  mailer.js          skickar orderbekräftelse
schema.sql           skapar databasen
```

## Säkerhet

- Lösenord sparas aldrig i klartext (bcrypt)
- Hemligheter ligger i `.env`, som inte finns på GitHub
- SQL-frågor är parametriserade (skydd mot SQL-injektion)
- Admin-rättigheter kontrolleras i API:t, inte bara i gränssnittet