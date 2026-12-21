import { IProduct } from "../../types/index";
import { IEvents } from '../base/Events';

export class BasketModel {
  private items: IProduct[] = [];

  constructor(protected events: IEvents) {}

  getItems(): IProduct[] {
    return [...this.items];
  }

  addItem(product: IProduct): void {
    this.items.push(product);
    this.events.emit('basket:changed');
  }

  removeItem(id: string): void {
    const indexToRemove = this.items.findIndex((item) => item.id === id);
    if (indexToRemove !== -1) {
      this.items.splice(indexToRemove, 1);
      this.events.emit('basket:changed');
    };
  }

  clearBasket(): void {
    this.items = [];
    this.events.emit('basket:changed');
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
