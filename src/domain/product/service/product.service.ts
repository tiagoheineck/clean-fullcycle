import Product from "../entity/product";
import NotificationError from "../../@shared/notification/notification.error";

export default class ProductService {
  static increasePrice(products: Product[], percentage: number): Product[] {
    products.forEach((product) => {
      product.changePrice((product.price * percentage) / 100 + product.price);
      if (product.notification.hasErrors()) {
        throw new NotificationError(product.notification.getErrors());
      }
    });
    return products;
  }
}
