import request from "supertest";
import ProductModel from "../../product/repository/sequelize/product.model";
import { app, databaseReady, sequelize } from "../express";

describe("E2E test for product listing", () => {
  beforeAll(async () => {
    await databaseReady;
  });

  beforeEach(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("returns persisted products as JSON", async () => {
    const products = [
      { id: "1", name: "Product 1", price: 10 },
      { id: "2", name: "Product 2", price: 20.5 },
    ];
    await ProductModel.bulkCreate(products);

    const response = await request(app).get("/product").set("Accept", "application/json");

    expect(response.status).toBe(200);
    expect(response.type).toBe("application/json");
    expect(response.body.products).toHaveLength(2);
    expect(response.body.products).toEqual(expect.arrayContaining(products));
  });

  it("returns an empty list when no products are registered", async () => {
    const response = await request(app).get("/product");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ products: [] });
  });
});
