import { TPayment, IBuyer, Errors } from "../../types/index";

export class Buyer {
  private payment: TPayment | null = null;
  private address: string | null = '';
  private phone: string | null = '';
  private email: string | null = '';

  setData(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) this.payment = data.payment;
    if (data.address !== undefined) this.address = data.address;
    if (data.phone !== undefined) this.phone = data.phone;
    if (data.email !== undefined) this.email = data.email;
  }

  getData(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      phone: this.phone,
      email: this.email
    };
  }

  clearData() {
    this.payment = null;
    this.address = '';
    this.phone = '';
    this.email = '';
  }

  validateData(): Errors {
    const errors: Errors = {};

    if (!this.payment) {
      errors.payment = 'Не выбран вид оплаты';
    }

    if (!this.address) {
      errors.address = 'Укажите адрес';
    }

    if (!this.phone) {
      errors.phone = 'Укажите телефон';
    }

    if (!this.email) {
      errors.email = 'Укажите email';
    }

    return errors;
  }
}