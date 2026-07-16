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

// DELETE /products/id - Eliminar producto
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

module.exports = router;
