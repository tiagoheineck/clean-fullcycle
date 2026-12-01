import Product from "../../../domain/product/entity/product";
import UpdateProductUseCase from "./update.product.usecase";

describe("UpdateProductUseCase unit", () => {
  const repository = {
    create: jest.fn(), update: jest.fn(), findAll: jest.fn(), find: jest.fn(),
  };
  const usecase = new UpdateProductUseCase(repository);

  beforeEach(() => {
    repository.find.mockResolvedValue(new Product("1", "Original", 10));
  });

  it("updates and returns the product", async () => {
    const input = { id: "1", name: "Updated", price: 20 };
    expect(await usecase.execute(input)).toEqual(input);
    expect(repository.find).toHaveBeenCalledWith("1");
    expect(repository.update).toHaveBeenCalledTimes(1);
    expect(repository.update.mock.calls[0][0]).toMatchObject(input);
  });

  it.each([
    [{ id: "1", name: "", price: 20 }, "Name is required"],
    [{ id: "1", name: "Updated", price: -1 }, "Price must be greater than zero"],
  ])("does not persist invalid changes", async (input, message) => {
    await expect(usecase.execute(input)).rejects.toThrow(message);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it("reports both invalid fields without persisting", async () => {
    await expect(usecase.execute({ id: "1", name: "", price: -1 })).rejects.toMatchObject({
      errors: [
        { context: "product", message: "Name is required" },
        { context: "product", message: "Price must be greater than zero" },
      ],
    });
    expect(repository.update).not.toHaveBeenCalled();
  });

  it("propagates missing product errors", async () => {
    repository.find.mockRejectedValueOnce(new Error("Product not found"));
    await expect(usecase.execute({ id: "missing", name: "Updated", price: 20 }))
      .rejects.toThrow("Product not found");
    expect(repository.update).not.toHaveBeenCalled();
  });

  it("propagates persistence errors", async () => {
    repository.update.mockRejectedValueOnce(new Error("Database error"));
    await expect(usecase.execute({ id: "1", name: "Updated", price: 20 }))
      .rejects.toThrow("Database error");
  });
});
