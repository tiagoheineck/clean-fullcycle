import Product from "./product";

describe("Product unit tests", () => {
  it.each([
    ["", "Product 1", 100, "Id is required"],
    ["123", "", 100, "Name is required"],
    ["123", "Name", -1, "Price must be greater than zero"],
  ])("records invalid fields without throwing", (id, name, price, message) => {
    const product = new Product(id, name, price);
    expect(product.notification.hasErrors()).toBe(true);
    expect(product.notification.getErrors()).toEqual([{ context: "product", message }]);
    expect(product.validate()).toBe(false);
    expect(product.notification.getErrors()).toHaveLength(1);
  });

  it("records name and price errors together", () => {
    const product = new Product("123", "", -1);
    expect(product.notification.getErrors()).toEqual([
      { context: "product", message: "Name is required" },
      { context: "product", message: "Price must be greater than zero" },
    ]);
  });

  it("revalidates the current state without retaining corrected errors", () => {
    const product = new Product("123", "", -1);
    product.changeName("Valid name");
    expect(product.notification.getErrors()).toEqual([
      { context: "product", message: "Price must be greater than zero" },
    ]);
    product.changePrice(0);
    expect(product.notification.hasErrors()).toBe(false);
    expect(product.validate()).toBe(true);
    expect(product.notification.getErrors()).toEqual([]);
    product.changeName("");
    expect(product.notification.getErrors()).toEqual([
      { context: "product", message: "Name is required" },
    ]);
  });

  it("should change name", () => {
    const product = new Product("123", "Product 1", 100);
    product.changeName("Product 2");
    expect(product.name).toBe("Product 2");
  });

  it("should change price", () => {
    const product = new Product("123", "Product 1", 100);
    product.changePrice(150);
    expect(product.price).toBe(150);
  });
});
