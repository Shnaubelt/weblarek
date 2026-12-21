import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import { IModal } from "../../types/index";

export class Modal extends Component<IModal> {
  protected modalCloseButton: HTMLButtonElement;
  protected contentElement: HTMLElement;

  constructor(container: HTMLElement) {
    super(container);

    this.modalCloseButton = ensureElement<HTMLButtonElement>(
      ".modal__close",
      this.container,
    );
    this.contentElement = ensureElement<HTMLElement>(
      ".modal__content",
      this.container,
    );

    this.modalCloseButton.addEventListener("click", () => {
      this.closeModal();
    });

    this.container.addEventListener("click", (event: MouseEvent) => {
      if (event.target === this.container) {
        this.closeModal();
      }
    });
  }

  set content(value: HTMLElement) {
    this.contentElement.replaceChildren(value);
  }

  openModal(): void {
    this.container.classList.add("modal_active");
  }

  closeModal(): void {
    this.container.classList.remove("modal_active");
  }
}
