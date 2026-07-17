class Product {
  constructor(id, name, descr, price, creationDate, updateDate = null) {
    this.id = id;
    this.name = name;
    this.descr = descr;
    this.price = price;
    this.creationDate = creationDate;
    this.updateDate = updateDate;
  }
}

module.exports = Product;
