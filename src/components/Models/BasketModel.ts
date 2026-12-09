import { IProduct } from "../../types/index";

export class Basket {
  private items: IProduct[] = [];

  getItems(): IProduct[] {
    return this.items;
  }

  addItem(product: IProduct): void {
    this.items.push(product);
  }

  removeItem(product: IProduct): void {
    const indexToRemove = this.items.findIndex((item) => item.id === product.id);
    if (indexToRemove !== -1) {
      this.items.splice(indexToRemove, 1);
    };
  }

  clearBasket(): void {
    this.items = [];
  }

  getItemCount(): number {
    return this.items.length;
  }

  getTotalPrice(): number {
    return this.items.reduce((total, item) => {
      const price = item.price ?? 0;
      return total + price;
    }, 0);
  }

  hasItem(id: string): boolean {
    return this.items.some((item) => item.id === id);
  }
}
