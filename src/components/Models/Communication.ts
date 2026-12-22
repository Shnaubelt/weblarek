import { IApi } from "../../types/index";
import { IProductsResponse } from "../../types/index";
import { IOrder } from "../../types/index";
import { IOrderResponse } from "../../types/index";

export class Communication {
  constructor(private api: IApi) {}

  getProducts(): Promise<IProductsResponse> {
    return this.api.get<IProductsResponse>("/product/");
  }

  createOrder(order: IOrder): Promise<IOrderResponse> {
    return this.api.post<IOrderResponse>("/order/", order);
  }
}
