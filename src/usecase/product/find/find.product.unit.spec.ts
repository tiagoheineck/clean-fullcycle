import Product from "../../../domain/product/entity/product";
import FindProductUseCase from "./find.product.usecase";

describe("FindProductUseCase unit", () => {
  it("finds a product by id and maps its data", async () => {
    const repository = {
      create: jest.fn(), update: jest.fn(), findAll: jest.fn(),
      find: jest.fn().mockResolvedValue(new Product("1", "Product", 10)),
    };
    const output = await new FindProductUseCase(repository).execute({ id: "1" });
    expect(repository.find).toHaveBeenCalledWith("1");
    expect(output).toEqual({ id: "1", name: "Product", price: 10 });
  });

  it("propagates a missing product error", async () => {
    const repository = {
      create: jest.fn(), update: jest.fn(), findAll: jest.fn(),
      find: jest.fn().mockRejectedValue(new Error("Product not found")),
    };
    await expect(new FindProductUseCase(repository).execute({ id: "missing" }))
      .rejects.toThrow("Product not found");
  });
});
