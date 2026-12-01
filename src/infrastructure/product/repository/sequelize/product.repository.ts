import Product from "../../../../domain/product/entity/product";
import ProductRepositoryInterface from "../../../../domain/product/repository/product-repository.interface";
import NotificationError from "../../../../domain/@shared/notification/notification.error";
import ProductModel from "./product.model";

export default class ProductRepository implements ProductRepositoryInterface {
  async create(entity: Product): Promise<void> {
    this.ensureValid(entity);
    await ProductModel.create({
      id: entity.id,
      name: entity.name,
      price: entity.price,
    });
  }

  async update(entity: Product): Promise<void> {
    this.ensureValid(entity);
    await ProductModel.update(
      {
        name: entity.name,
        price: entity.price,
      },
      {
        where: {
          id: entity.id,
        },
      }
    );
  }

  async find(id: string): Promise<Product> {
    const productModel = await ProductModel.findOne({ where: { id } });
    if (!productModel) {
      throw new Error("Product not found");
    }
    return this.toProduct(productModel);
  }

  async findAll(): Promise<Product[]> {
    const productModels = await ProductModel.findAll();
    return productModels.map((productModel) => this.toProduct(productModel));
  }

  private toProduct(model: ProductModel): Product {
    const product = new Product(model.id, model.name, model.price);
    this.ensureValid(product);
    return product;
  }

  private ensureValid(product: Product): void {
    if (!product.validate()) {
      throw new NotificationError(product.notification.getErrors());
    }
  }
}
