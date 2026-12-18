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
    // Är den giltig får vi tillbaka innehållet (id och email).
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Spara användaren på req så att controllern kan använda den senare.
    req.user = payload;

    // Gå vidare till nästa steg (controllern).
    next();
  } catch (error) {
    // verify kastar ett fel om token är falsk eller utgången.
    res.status(401).json({ message: "Ogiltig eller utgången token" });
  }
}