import express, { NextFunction, Request, Response } from "express";
import ListProductUseCase from "../../../usecase/product/list/list.product.usecase";
import ProductRepository from "../../product/repository/sequelize/product.repository";

export const productRoute = express.Router();

productRoute.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const usecase = new ListProductUseCase(new ProductRepository());
    const output = await usecase.execute({});
    res.status(200).json(output);
  } catch (error) {
    next(error);
  }
});
