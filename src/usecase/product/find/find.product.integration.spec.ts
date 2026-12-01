import { Sequelize } from "sequelize-typescript";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import FindProductUseCase from "./find.product.usecase";

describe("FindProductUseCase integration", () => {
  let sequelize: Sequelize;

  beforeEach(async () => {
    sequelize = new Sequelize({ dialect: "sqlite", storage: ":memory:", logging: false });
    sequelize.addModels([ProductModel]);
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.close();
  });

  it("finds persisted data by id", async () => {
    await ProductModel.create({ id: "1", name: "Product", price: 10 });
    const output = await new FindProductUseCase(new ProductRepository()).execute({ id: "1" });
    expect(output).toEqual({ id: "1", name: "Product", price: 10 });
  });

  it("reports a missing product", async () => {
    await expect(new FindProductUseCase(new ProductRepository()).execute({ id: "missing" }))
      .rejects.toThrow("Product not found");
  });
});
