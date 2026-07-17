const express = require("express");
const router = express.Router();
let products = [];

// GET /products - Get all products
router.get("/", (req, res) => {
  res.status(200).json(products);
});

// POST /products - Create product
router.post("/", (req, res) => {
  const { name, descr, price } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    descr,
    price,
    creationDate: new Date(),
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// DELETE /products/:id - Eliminar producto
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = products.findIndex((p) => p.id === id);
  //si findIndex no encuentra nada, devuelve -1:
  if (index === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }
  //eliminar elemento
  products.splice(index, 1);
  res.status(204).send();
});

//GET /products/:id - Obtener 1 solo producto por id
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);
  //Si no se encuentra ningun producto:
  if (!product) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }
  res.status(200).json(product);
});

//PUT /products/:id - Actualizar producto
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = products.findIndex((p) => p.id === id);
  //si findIndex no encuentra nada, devuelve -1:
  if (index === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  const { name, descr, price } = req.body;

  products[index] = {
    ...products[index],
    name,
    descr,
    price,
    updateDate: new Date(),
  };
  res.status(200).json(products[index]);
});

module.exports = router;
