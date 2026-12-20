import jwt from "jsonwebtoken";

// Middleware = en funktion som körs INNAN controllern.
// Är token giltig släpper vi igenom anropet med next().
// Annars stoppar vi det direkt med 401.
export function requireAuth(req, res, next) {
  // Token skickas i headern: Authorization: Bearer <token>
  const header = req.headers.authorization;

  // Finns ingen header, eller börjar den inte med "Bearer ", är man inte inloggad.
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Du måste vara inloggad" });
  }

  // Dela upp "Bearer abc123" vid mellanslaget och ta den andra delen (själva token).
  const token = header.split(" ")[1];

  try {
    // verify kontrollerar signaturen med JWT_SECRET och att token inte gått ut.
    // Är den giltig får vi tillbaka innehållet (id, email och role).
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Spara användaren på req så att nästa steg kan använda den.
    req.user = payload;

    // Gå vidare till nästa steg.
    next();
  } catch (error) {
    // verify kastar ett fel om token är falsk eller utgången.
    res.status(401).json({ message: "Ogiltig eller utgången token" });
  }
}

// NYTT: släpper bara igenom admin.
// Den MÅSTE köras efter requireAuth, eftersom den använder req.user.
export function requireAdmin(req, res, next) {
  // Är rollen inte "admin" stoppar vi med 403 (förbjudet).
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Endast admin har tillåtelse" });
  }

  // Är man admin går anropet vidare till controllern.
  next();
}