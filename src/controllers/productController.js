import { products } from "../data/products.js";

export function getProducts(req, res) {
  res.json(products);
}

export function getProductById(req, res) {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Produkten hittades inte" });
  }

  res.json(product);
}

// Skapar en ny produkt. Datan kommer i req.body (det klienten skickar).
export function createProduct(req, res) {
  const { name, price, image } = req.body;

    // Validering: kolla att viktiga fält finns, annars 400 (felaktig förfrågan).
   if (!name || price === undefined) {
    return res.status(400).json({ message: "name och price krävs"});
  }

  // Nytt id: högsta id + 1. Math.max(...lista) hittar det största talet.

  const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) +1 : 1;

  const newProduct ={ id: newId, name, price: Number(price), image: image || ""};

  products.push(newProduct);

   // 201 = Created (skapades).
  res.status(201).json(newProduct);
}

// Tar bort en produkt. Id:t kommer från adressen: DELETE /products/7
export function deleteProduct(req, res) {
  const id = Number(req.params.id);

  // findIndex ger platsen i listan (0, 1, 2...), eller -1 om den inte finns.

  const index = products.findIndex((p) => p.id === id);
    
  // -1 betyder att ingen produkt hittades: svara 404.
  if (index === -1) {
    return res.status(404).json({message: "Produkten hittades inte"});
  }

    
  // splice(index, 1) tar bort 1 sak på platsen index.

  products.splice(index, 1);

  res.json({ message: "Produkten togs bort"});

}


// Ändrar en befintlig produkt. PUT /products/3


export function updateProduct(req, res) {
    // Id:t kommer från adressen (text), Number() gör om det till ett tal.
  const id = Number(req.params.id);

    // Hitta produkten som ska ändras.
  const product = products.find((p) => p.id === id);

    // Finns den inte: svara 404.
  if (!product) {
    return res.status(404).json({ message: "Producten hittades inte" });
  }

  // Plocka ut de nya värdena som klienten skickade.

  const {name, price, image} = req.body;


  // ?? betyder: använd det nya värdet om det finns, annars behåll det gamla.

  product.name = name ?? product.name;
  product.price = price !== undefined ? Number(price) : product.price;
  product.image = image ?? product.image;

  // Skicka tillbaka den uppdaterade produkten.

  res.json(product);
}