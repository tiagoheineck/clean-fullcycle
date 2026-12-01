import CreateProductUseCase from "./create.product.usecase";

describe("CreateProductUseCase unit", () => {
  const repository = {
    create: jest.fn(),
    find: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
  };
  const usecase = new CreateProductUseCase(repository);

  it("creates and returns a product", async () => {
    const output = await usecase.execute({ name: "Product", price: 12.5 });

    expect(output).toEqual({ id: expect.any(String), name: "Product", price: 12.5 });
    expect(output.id).not.toBe("");
    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(repository.create.mock.calls[0][0]).toMatchObject({
      id: output.id, name: output.name, price: output.price,
    });
  });

  it.each([
    [{ name: "", price: 10 }, "Name is required"],
    [{ name: "Product", price: -1 }, "Price must be greater than zero"],
  ])("rejects invalid input", async (input, message) => {
    await expect(usecase.execute(input)).rejects.toThrow(message);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it("reports all validation errors without persisting", async () => {
    await expect(usecase.execute({ name: "", price: -1 })).rejects.toMatchObject({
      errors: [
        { context: "product", message: "Name is required" },
        { context: "product", message: "Price must be greater than zero" },
      ],
    });
    expect(repository.create).not.toHaveBeenCalled();
  });

  it("propagates persistence errors", async () => {
    repository.create.mockRejectedValueOnce(new Error("Database error"));
    await expect(usecase.execute({ name: "Product", price: 0 })).rejects.toThrow("Database error");
  });
});
