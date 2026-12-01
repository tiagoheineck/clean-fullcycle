import { Sequelize } from "sequelize-typescript";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import CreateProductUseCase from "./create.product.usecase";

describe("CreateProductUseCase integration", () => {
  let sequelize: Sequelize;

  beforeEach(async () => {
    sequelize = new Sequelize({ dialect: "sqlite", storage: ":memory:", logging: false });
    sequelize.addModels([ProductModel]);
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.close();
  });

  it("persists the returned product", async () => {
    const output = await new CreateProductUseCase(new ProductRepository()).execute({
      name: "Product", price: 12.5,
    });
    expect(output).toEqual({ id: expect.any(String), name: "Product", price: 12.5 });
    const stored = await ProductModel.findByPk(output.id);
    expect(stored.toJSON()).toEqual(output);
  });

  it("does not persist invalid products", async () => {
    await expect(new CreateProductUseCase(new ProductRepository()).execute({
      name: "", price: 10,
    })).rejects.toThrow("Name is required");
    expect(await ProductModel.count()).toBe(0);
  });
});
