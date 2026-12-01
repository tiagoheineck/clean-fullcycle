import Product from "../entity/product";
import ProductService from "./product.service";

describe("Product service unit tests", () => {
  it("should change the prices of all products", () => {
    const product1 = new Product("product1", "Product 1", 10);
    const product2 = new Product("product2", "Product 2", 20);
    const products = [product1, product2];

    ProductService.increasePrice(products, 100);

    expect(product1.price).toBe(20);
    expect(product2.price).toBe(40);
  });

  it("reports an invalid price after applying a discount", () => {
    const product = new Product("product1", "Product 1", 10);
    expect(() => ProductService.increasePrice([product], -200)).toThrow(
      "product: Price must be greater than zero"
    );
  });
});
