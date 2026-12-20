import { pool } from "../db.js";

// SKAPA en beställning. Kräver inloggning (req.user finns från requireAuth).
export async function createOrder(req, res) {
  const { items, name, address, zip, city } = req.body;

  // Kontrollera att varukorgen inte är tom.
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Varukorgen är tom" });
  }

  // Kontrollera leveransuppgifterna.
  if (!name || !address || !zip || !city) {
    return res.status(400).json({ message: "Namn, adress, postnummer och ort krävs" });
  }

  // Kontrollera varje rad: productId och quantity ska vara heltal, och quantity minst 1.
  for (const item of items) {
    if (!Number.isInteger(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1) {
      return res.status(400).json({ message: "Ogiltig rad i beställningen" });
    }
  }

  // En connection = en egen anslutning som vi behöver för en transaktion.
  const connection = await pool.getConnection();

  try {
    // Transaktion = allt eller inget. Går något fel ångras ALLA ändringar.
    await connection.beginTransaction();

    // Hämta produkterna från databasen. IN (?) med en lista ger: WHERE id IN (1, 3, ...)
    const ids = items.map((item) => item.productId);
    const [products] = await connection.query(
      "SELECT id, name, price FROM products WHERE id IN (?)",
      [ids]
    );

    // Räkna ut totalsumman och bygg raderna. Priset hämtas från DATABASEN,
    // aldrig från kundens anrop, annars skulle man kunna skicka med eget pris.
    let total = 0;
    const rows = [];

    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);

      if (!product) {
        await connection.rollback();
        return res.status(400).json({ message: "En produkt i beställningen finns inte" });
      }

      total += product.price * item.quantity;
      rows.push([product.id, product.name, product.price, item.quantity]);
    }

    // Skapa själva ordern. req.user.id kommer från token.
    const [orderResult] = await connection.query(
      "INSERT INTO orders (user_id, customer_name, address, zip, city, total) VALUES (?, ?, ?, ?, ?, ?)",
      [req.user.id, name, address, zip, city, total]
    );
    const orderId = orderResult.insertId;

    // Skapa en rad i order_items för varje produkt.
    for (const row of rows) {
      await connection.query(
        "INSERT INTO order_items (order_id, product_id, product_name, price, quantity) VALUES (?, ?, ?, ?, ?)",
        [orderId, ...row]
      );
    }

    // Allt gick bra: spara ändringarna på riktigt.
    await connection.commit();

    res.status(201).json({ id: orderId, total });
  } catch (error) {
    // Något gick fel: ångra allt, och skicka felet vidare (blir 500).
    await connection.rollback();
    throw error;
  } finally {
    // Lämna tillbaka anslutningen till poolen, oavsett om det gick bra eller inte.
    connection.release();
  }
}

// HÄMTA den inloggade användarens egna beställningar.
export async function getMyOrders(req, res) {
  const [orders] = await pool.query(
    "SELECT id, total, created_at FROM orders WHERE user_id = ? ORDER BY created_at DESC",
    [req.user.id]
  );

  res.json(orders);
}