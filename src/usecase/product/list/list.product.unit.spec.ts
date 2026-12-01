import Product from "../../../domain/product/entity/product";
import ListProductUseCase from "./list.product.usecase";

describe("ListProductUseCase unit", () => {
  const repository = {
    create: jest.fn(), update: jest.fn(), find: jest.fn(), findAll: jest.fn(),
  };
  const usecase = new ListProductUseCase(repository);

  it("maps all products", async () => {
    repository.findAll.mockResolvedValueOnce([
      new Product("1", "First", 10), new Product("2", "Second", 20),
    ]);
    expect(await usecase.execute({})).toEqual({
      products: [{ id: "1", name: "First", price: 10 }, { id: "2", name: "Second", price: 20 }],
    });
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });

  it("returns an empty list", async () => {
    repository.findAll.mockResolvedValueOnce([]);
    expect(await usecase.execute({})).toEqual({ products: [] });
  });

  it("propagates repository errors", async () => {
    repository.findAll.mockRejectedValueOnce(new Error("Database error"));
    await expect(usecase.execute({})).rejects.toThrow("Database error");
  });
});
