import Product from "../entity/product";
import ProductYupValidator from "./product.yup.validator";

describe("Product Yup validator", () => {
  it("adds all validation errors to the product notification", () => {
    const product = new Product("", "", -1);
    product.notification.clear();

    new ProductYupValidator().validate(product);

    expect(product.notification.getErrors()).toEqual([
      { context: "product", message: "Id is required" },
      { context: "product", message: "Name is required" },
      { context: "product", message: "Price must be greater than zero" },
    ]);
  });

  it.each([0, 0.01, NaN, Infinity])("preserves existing price rules for %s", (price) => {
    const product = new Product("id", " ", price);
    expect(product.notification.hasErrors()).toBe(false);
  });

  it("rejects a negative fractional price", () => {
    const product = new Product("id", "Product", -0.01);
    expect(product.notification.getErrors()).toEqual([
      { context: "product", message: "Price must be greater than zero" },
    ]);
  });
});
