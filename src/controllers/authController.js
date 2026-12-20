import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

// REGISTRERA en ny användare.
export async function register(req, res) {
  const { email, password } = req.body;

  // Kontrollera att båda finns och att lösenordet inte är för kort.
  if (!email || !password || password.length < 6) {
    return res
      .status(400)
      .json({ message: "E-post krävs och lösenordet måste vara minst 6 tecken" });
  }

  // Finns e-posten redan?
  const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
  if (existing.length > 0) {
    return res.status(409).json({ message: "E-posten är redan registrerad" });
  }

  // Kryptera lösenordet. 10 = hur många gånger det "blandas" (högre = säkrare men långsammare).
  const passwordHash = await bcrypt.hash(password, 10);

  // Spara användaren. Vi sparar hashen, aldrig lösenordet.
  // Kolumnen role fylls i automatiskt med 'customer' (DEFAULT i databasen).
  const [result] = await pool.query(
    "INSERT INTO users (email, password_hash) VALUES (?, ?)",
    [email, passwordHash]
  );

  res.status(201).json({ id: result.insertId, email });
}

// LOGGA IN en användare och skicka tillbaka en token.
export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "E-post och lösenord krävs" });
  }

  // Hämta användaren med den e-posten. SELECT * tar även med kolumnen role.
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  const user = rows[0];

  // Samma felmeddelande för fel e-post och fel lösenord,
  // så att ingen kan gissa vilka e-postadresser som finns.
  if (!user) {
    return res.status(401).json({ message: "Fel e-post eller lösenord" });
  }

  // Jämför det som skrevs in med den sparade hashen.
  const passwordOk = await bcrypt.compare(password, user.password_hash);
  if (!passwordOk) {
    return res.status(401).json({ message: "Fel e-post eller lösenord" });
  }

  // role följer med i token. Då kan servern se på varje anrop
  // om användaren är admin eller kund.
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  // Skicka även tillbaka e-post och role, så att React kan visa rätt saker.
  res.json({ token, email: user.email, role: user.role });
}