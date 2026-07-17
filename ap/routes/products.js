const express = require("express");
const Product = require("../models/product");
const router = express.Router();
let products = [];

//--------------ERRORES--------------------//

const validarProducto = (body) => {
  const errores = [];
  //valida si no hay nombre, no es texto o es un espacio en blanco ""
  if (!body.name || typeof body.name !== "string" || !body.name.trim()) {
    errores.push("El campo 'nombre' es obligatorio y debe ser texto");
  }
  //valida si el precio no esta definido o si esta vacio
  if (body.price === undefined || body.price === null) {
    errores.push("El campo 'price' es obligatorio");
  } else if (
    //adiocionalmente valida si el tipo no es numerico, si es un numero valido o si es menor a 0
    typeof body.price !== "number" ||
    isNaN(body.price) ||
    body.price < 0
  ) {
    errores.push("El campo 'price' debe ser un numero mayor o igual a 0");
  }
  return errores;
};

//----------------RUTAS---------------//

// GET /products - Get all products
router.get("/", (req, res) => {
  res.status(200).json(products);
});

// POST /products - Create product
router.post("/", (req, res) => {
  //validar el producto
  const errores = validarProducto(req.body);
  if (errores.length > 0) {
    return res.status(400).json({ errors: errores });
  }
  //crear el producto
  const { name, descr, price } = req.body;
  const newProduct = new Product(
    products.length + 1,
    name.trim(),
    descr || "",
    price,
    new Date(),
  );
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
  //validar el producto
  const errores = validarProducto(req.body);
  if (errores.length > 0) {
    return res.status(400).json({ errors: errores });
  }
  //actualizar el producto
  const id = parseInt(req.params.id, 10);
  const index = products.findIndex((p) => p.id === id);
  //si findIndex no encuentra nada, devuelve -1:
  if (index === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  const { name, descr, price } = req.body;

  products[index] = new Product(
    id,
    name.trim(),
    descr || "",
    price,
    products[index].creationDate,
    new Date(),
  );
  res.status(200).json(products[index]);
});

module.exports = router;
