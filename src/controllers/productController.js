import { pool } from "../db.js";

// async/await: vi väntar på att databasen svarar.
// ? i SQL är platshållare. Värdena skickas separat i en lista,
// vilket skyddar mot SQL-injektion.

export async function getProducts(req, res) {
  // [rows] plockar ut raderna ur svaret.
  const [rows] = await pool.query("SELECT * FROM products");
  res.json(rows);
}

export async function getProductById(req, res) {
  const id = Number(req.params.id);
  const [rows] = await pool.query("SELECT * FROM products WHERE id = ?", [id]);

  if (rows.length === 0) {
    return res.status(404).json({ message: "Produkten hittades inte" });
  }

  res.json(rows[0]);
}

export async function createProduct(req, res) {
  const { name, price, image } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ message: "name och price krävs" });
  }

  const [result] = await pool.query(
    "INSERT INTO products (name, price, image) VALUES (?, ?, ?)",
    [name, Number(price), image || ""]
  );

  // result.insertId = id som MySQL skapade (AUTO_INCREMENT).
  res.status(201).json({ id: result.insertId, name, price: Number(price), image: image || "" });
}

export async function updateProduct(req, res) {
  const id = Number(req.params.id);
  const [rows] = await pool.query("SELECT * FROM products WHERE id = ?", [id]);

  if (rows.length === 0) {
    return res.status(404).json({ message: "Produkten hittades inte" });
  }

  const current = rows[0];
  const { name, price, image } = req.body;

  // ?? = använd det nya värdet om det finns, annars det gamla.
  const updated = {
    name: name ?? current.name,
    price: price !== undefined ? Number(price) : current.price,
    image: image ?? current.image
  };

  await pool.query(
    "UPDATE products SET name = ?, price = ?, image = ? WHERE id = ?",
    [updated.name, updated.price, updated.image, id]
  );

  res.json({ id, ...updated });
}

export async function deleteProduct(req, res) {
  const id = Number(req.params.id);
  const [result] = await pool.query("DELETE FROM products WHERE id = ?", [id]);

  // affectedRows = hur många rader som påverkades. 0 = ingen hittades.
  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Produkten hittades inte" });
  }

  res.json({ message: "Produkten togs bort" });
}