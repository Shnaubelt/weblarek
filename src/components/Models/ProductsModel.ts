import { IProduct } from "../../types/index";

export class Products {
  private items: IProduct[] = [];
  private selectedProduct: IProduct | null = null;

  getItems(): IProduct[] {
    return [...this.items];
  }

  setItems(items: IProduct[]): void {
    this.items = [...items];
    if (this.selectedProduct) {
      this.selectedProduct =
        this.items.find(item => item.id === this.selectedProduct?.id) ?? null;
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
  }
}
