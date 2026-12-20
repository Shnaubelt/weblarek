import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import { ISuccess, ISuccessActions } from '../../types/index';

export class Success extends Component<ISuccess> {
    protected descriptionElement: HTMLElement;
    protected closeButton: HTMLButtonElement;

    constructor(container: HTMLElement, actions?: ISuccessActions) {
        super(container);

        this.descriptionElement = ensureElement<HTMLElement>('.order-success__description', this.container);
        this.closeButton = ensureElement<HTMLButtonElement>('.order-success__close', this.container);

        if (actions?.onClose) {
            this.closeButton.addEventListener('click', actions.onClose);
        }
    }

    set total(value: number) {
        this.descriptionElement.textContent = `Списано ${value} синапсов`
    }
}