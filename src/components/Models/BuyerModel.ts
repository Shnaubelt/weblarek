import { TPayment, IBuyer, Errors } from "../../types/index";
import { IEvents } from "../base/Events";

export class BuyerModel {
  private payment: TPayment | null = null;
  private address: string = "";
  private phone: string = "";
  private email: string = "";

  constructor(protected events: IEvents) {}

  setData(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) this.payment = data.payment;
    if (data.address !== undefined) this.address = data.address;
    if (data.phone !== undefined) this.phone = data.phone;
    if (data.email !== undefined) this.email = data.email;
    this.events.emit("buyer:changed");
  }

  getData(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      phone: this.phone,
      email: this.email,
    };
  }

  clearData(): void {
    this.payment = null;
    this.address = "";
    this.phone = "";
    this.email = "";
    this.events.emit("buyer:changed");
  }

  validateData(): Errors {
    const errors: Errors = {};

    if (!this.payment) {
      errors.payment = "Не выбран вид оплаты";
    }

    if (!this.address.trim()) {
      errors.address = "Необходимо указать адрес";
    }

    if (!this.phone.trim()) {
      errors.phone = "Укажите телефон";
    }

    if (!this.email.trim()) {
      errors.email = "Укажите email";
    }

    return errors;
  }
}
