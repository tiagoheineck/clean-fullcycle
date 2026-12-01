import { Sequelize } from "sequelize-typescript";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import UpdateProductUseCase from "./update.product.usecase";

describe("UpdateProductUseCase integration", () => {
  let sequelize: Sequelize;

  beforeEach(async () => {
    sequelize = new Sequelize({ dialect: "sqlite", storage: ":memory:", logging: false });
    sequelize.addModels([ProductModel]);
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.close();
  });

  it("persists updated fields", async () => {
    await ProductModel.create({ id: "1", name: "Original", price: 10 });
    const input = { id: "1", name: "Updated", price: 20 };
    expect(await new UpdateProductUseCase(new ProductRepository()).execute(input)).toEqual(input);
    expect((await ProductModel.findByPk("1")).toJSON()).toEqual(input);
  });

  it("leaves stored data unchanged on invalid input", async () => {
    const original = { id: "1", name: "Original", price: 10 };
    await ProductModel.create(original);
    await expect(new UpdateProductUseCase(new ProductRepository()).execute({
      id: "1", name: "Updated", price: -1,
    })).rejects.toThrow("Price must be greater than zero");
    expect((await ProductModel.findByPk("1")).toJSON()).toEqual(original);
  });

  it("reports a missing product", async () => {
    await expect(new UpdateProductUseCase(new ProductRepository()).execute({
      id: "missing", name: "Updated", price: 20,
    })).rejects.toThrow("Product not found");
  });

  it("reports multiple errors and leaves stored data unchanged", async () => {
    const original = { id: "1", name: "Original", price: 10 };
    await ProductModel.create(original);
    await expect(new UpdateProductUseCase(new ProductRepository()).execute({
      id: "1", name: "", price: -1,
    })).rejects.toMatchObject({
      errors: [
        { context: "product", message: "Name is required" },
        { context: "product", message: "Price must be greater than zero" },
      ],
    });
    expect((await ProductModel.findByPk("1")).toJSON()).toEqual(original);
  });
});
