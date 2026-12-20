import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import { IBasket, IBasketActions } from '../../types/index';

export class Basket extends Component<IBasket> {
    protected listElement: HTMLElement;
    protected totalElement: HTMLElement;
    protected orderButton: HTMLButtonElement;

    constructor(container: HTMLElement, actions?: IBasketActions) {
        super(container);

        this.listElement = ensureElement<HTMLElement>('.basket__list', this.container);
        this.totalElement = ensureElement<HTMLElement>('.basket__price', this.container);
        this.orderButton = ensureElement<HTMLButtonElement>('.basket__button', this.container);

        if (actions?.onOrder) {
            this.orderButton.addEventListener('click', actions.onOrder);
        }
    }

    set items(value: HTMLElement[]) {
        this.listElement.replaceChildren(...value);
    }
    set total(value: number) {
        this.totalElement.textContent = `${value} синапсов`;
    }
    set buttonDisabled(value: boolean) {
      this.orderButton.disabled = value;
    }
}