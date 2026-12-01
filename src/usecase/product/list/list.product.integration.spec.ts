import { Sequelize } from "sequelize-typescript";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import ListProductUseCase from "./list.product.usecase";

describe("ListProductUseCase integration", () => {
  let sequelize: Sequelize;

  beforeEach(async () => {
    sequelize = new Sequelize({ dialect: "sqlite", storage: ":memory:", logging: false });
    sequelize.addModels([ProductModel]);
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.close();
  });

  it("lists persisted products", async () => {
    await ProductModel.bulkCreate([
      { id: "1", name: "First", price: 10 },
      { id: "2", name: "Second", price: 20 },
    ]);
    const output = await new ListProductUseCase(new ProductRepository()).execute({});
    expect(output.products).toHaveLength(2);
    expect(output.products).toEqual(expect.arrayContaining([
      { id: "1", name: "First", price: 10 }, { id: "2", name: "Second", price: 20 },
    ]));
  });

  it("returns an empty list when there are no products", async () => {
    expect(await new ListProductUseCase(new ProductRepository()).execute({}))
      .toEqual({ products: [] });
  });
});
