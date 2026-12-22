import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import { IBaseForm, IFormActions } from "../../types/index";

export abstract class BaseForm<T extends IBaseForm> extends Component<T> {
  protected submitButton: HTMLButtonElement;
  protected errorForm: HTMLElement;

  constructor(container: HTMLElement, actions?: IFormActions) {
    super(container);

    this.submitButton = ensureElement<HTMLButtonElement>(
      '.button[type="submit"]',
      this.container,
    );
    this.errorForm = ensureElement<HTMLElement>(
      ".form__errors",
      this.container,
    );

    this.container.addEventListener("submit", (event) => {
      event.preventDefault();
      actions?.onSubmit?.();
    });
  }

  set error(value: string) {
    this.errorForm.textContent = value;
  }

  set buttonDisabled(value: boolean) {
    this.submitButton.disabled = value;
  }
}
