import { BaseForm } from './BaseForm';
import { TContactsForm, IContactsFormActions } from '../../types/index';
import { ensureElement } from '../../utils/utils';

export class ContactsForm extends BaseForm<TContactsForm> {
    protected emailInput: HTMLInputElement;
    protected phoneInput: HTMLInputElement;

    constructor(container: HTMLFormElement, actions?: IContactsFormActions) {
      super(container, actions);

      this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', this.container);
      this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', this.container);

      this.emailInput.addEventListener('input', () => {
            actions?.onEmailChange?.(this.emailInput.value);
        });

        this.phoneInput.addEventListener('input', () => {
            actions?.onPhoneChange?.(this.phoneInput.value);
        });
    }

    set email(value: string) {
        this.emailInput.value = value;
    }
    set phone(value: string) {
        this.phoneInput.value = value;
    }
}