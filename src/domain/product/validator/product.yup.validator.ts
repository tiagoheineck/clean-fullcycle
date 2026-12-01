import * as yup from "yup";
import ValidatorInterface from "../../@shared/validator/validator.interface";
import type Product from "../entity/product";

export default class ProductYupValidator implements ValidatorInterface<Product> {
  validate(entity: Product): void {
    try {
      yup.object().shape({
        id: yup.string().required("Id is required"),
        name: yup.string().required("Name is required"),
        price: yup.mixed<number>().test(
          "non-negative",
          "Price must be greater than zero",
          (price) => !(price < 0)
        ),
      }).validateSync(
        { id: entity.id, name: entity.name, price: entity.price },
        { abortEarly: false, strict: true }
      );
    } catch (error) {
      if (!(error instanceof yup.ValidationError)) {
        throw error;
      }
      error.errors.forEach((message) => {
        entity.notification.addError({ context: "product", message });
      });
    }
  }
}
