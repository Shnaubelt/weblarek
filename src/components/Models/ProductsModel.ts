import { IProduct } from "../../types/index";
import { IEvents } from "../base/Events";

export class ProductsModel {
  private items: IProduct[] = [];
  private selectedProduct: IProduct | null = null;

  constructor(protected events: IEvents) {}

  getItems(): IProduct[] {
    return [...this.items];
  }

  setItems(items: IProduct[]): void {
    const previousSelectedProduct = this.selectedProduct;
    this.items = [...items];
    if (previousSelectedProduct) {
      this.selectedProduct =
        this.items.find((item) => item.id === previousSelectedProduct.id) ??
        null;
    }
    this.events.emit("products:changed");
    if (previousSelectedProduct !== this.selectedProduct) {
      this.events.emit("product:selected");
    }
  }

  getProductById(id: string): IProduct | null {
    return this.items.find((item) => item.id === id) ?? null;
  }

  getSelectedProduct(): IProduct | null {
    return this.selectedProduct;
  }

  setSelectedProduct(product: IProduct): void {
    this.selectedProduct = product;
    this.events.emit("product:selected");
  }
}
