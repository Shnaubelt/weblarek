import { ensureElement } from "./utils/utils";

import "./scss/styles.scss";

import { Products } from "./components/Models/ProductsModel";
import { Basket } from "./components/Models/BasketModel";
import { Buyer } from "./components/Models/BuyerModel";
//import { apiProducts } from './utils/data';
import { Api } from "./components/base/Api";
import { Communication } from "./components/Models/Communication";
import { API_URL } from "./utils/constants";

import { EventEmitter } from "./components/base/Events";
import { Header } from "./components/View/Header";
import { Gallery } from "./components/View/Gallery";
import { CardCatalog } from "./components/View/CardCatalog";
import { CardModalPreview } from "./components/View/CardModalPreview";
import { CardBasket } from "./components/View/CardBasket";
import { Basket as BasketView } from "./components/View/Basket";
import { OrderForm } from "./components/View/OrderForm";
import { ContactsForm } from "./components/View/ContactsForm";
import { Success } from "./components/View/Success";
import { Modal } from "./components/View/Modal";
import { IOrder } from "./types/index";

// Шаблоны
const headerContainer = ensureElement<HTMLElement>(".header");
const galleryContainer = ensureElement<HTMLElement>(".gallery");
const modalContainer = ensureElement<HTMLElement>("#modal-container");
const basketTemplate = ensureElement<HTMLTemplateElement>("#basket");
const basketCardTemplate = ensureElement<HTMLTemplateElement>("#card-basket");
const catalogTemplate = ensureElement<HTMLTemplateElement>("#card-catalog");
const orderTemplate = ensureElement<HTMLTemplateElement>("#order");
const contactsTemplate = ensureElement<HTMLTemplateElement>("#contacts");
const successTemplate = ensureElement<HTMLTemplateElement>("#success");

// Модели
const events = new EventEmitter();
const productsModel = new Products(events);
const api = new Api(API_URL);
const communication = new Communication(api);
const basketModel = new Basket(events);
const buyerModel = new Buyer(events);

// Header
const header = new Header(headerContainer, {
  onBasketClick: () => {
    updateBasket();

    modal.render({
      content: basketView.render(),
    });

    modal.openModal();
  },
});
header.counter = basketModel.getItemCount();

// Gallery
const gallery = new Gallery(galleryContainer);

// Modal
const modal = new Modal(modalContainer);

// Basket
const basketElement = basketTemplate.content
  .querySelector<HTMLElement>(".basket")!
  .cloneNode(true) as HTMLElement;
const basketView = new BasketView(basketElement, {
  onOrder: () => {
    modal.render({
      content: orderForm.render({
        payment: buyerModel.getData().payment ?? "",
        address: buyerModel.getData().address,
      }),
    });

    modal.openModal();
  },
});

// OrderForm
const orderElement = orderTemplate.content
  .querySelector<HTMLFormElement>("form")!
  .cloneNode(true) as HTMLFormElement;

const orderForm = new OrderForm(orderElement, {
  onPaymentChange: (payment) => {
    buyerModel.setData({ payment });
  },
  onAddressChange: (address) => {
    buyerModel.setData({ address });
  },
  onSubmit: () => {
    const errors = buyerModel.validateData();

    if (errors.payment || errors.address) {
      orderForm.error = errors.payment || errors.address || "";
      return;
    }

    modal.render({
      content: contactsForm.render({
        email: buyerModel.getData().email,
        phone: buyerModel.getData().phone,
      }),
    });
  },
});

// ContactsForm
const contactsElement = contactsTemplate.content
  .querySelector<HTMLFormElement>("form")!
  .cloneNode(true) as HTMLFormElement;

const contactsForm = new ContactsForm(contactsElement, {
  onEmailChange: (email) => {
    buyerModel.setData({ email });
  },
  onPhoneChange: (phone) => {
    buyerModel.setData({ phone });
  },
  onSubmit: () => {
    const errors = buyerModel.validateData();

    if (errors.email || errors.phone) {
      contactsForm.error = errors.email || errors.phone || "";
      return;
    }

    const buyer = buyerModel.getData();

    const order: IOrder = {
      payment: buyer.payment!,
      address: buyer.address,
      email: buyer.email,
      phone: buyer.phone,
      total: basketModel.getTotalPrice(),
      items: basketModel.getItems().map((item) => item.id),
    };

    communication
      .createOrder(order)
      .then((response) => {
        success.total = response.total;

        modal.render({
          content: success.render({}),
        });

        modal.openModal();

        basketModel.clearBasket();
        buyerModel.clearData();
      })
      .catch((error) => {
        console.error("Ошибка при оформлении заказа:", error);
      });
  },
});

// Success
const successElement = successTemplate.content
  .querySelector<HTMLElement>(".order-success")!
  .cloneNode(true) as HTMLElement;

const success = new Success(successElement, {
  onClose: () => {
    modal.closeModal();
  },
});

// CardCatalog
events.on("products:changed", () => {
  const cards = productsModel.getItems().map((product) => {
    const card = new CardCatalog(
      catalogTemplate.content
        .querySelector<HTMLElement>(".card")!
        .cloneNode(true) as HTMLElement,
      {
        onClick: () => {
          productsModel.setSelectedProduct(product);
        },
      },
    );

    return card.render({
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
    });
  });

  gallery.render({ catalog: cards });
});

// CardModalPreview
events.on("product:selected", () => {
  const product = productsModel.getSelectedProduct();

  if (!product) return;

  const cardElement = ensureElement<HTMLTemplateElement>("#card-preview")
    .content.querySelector<HTMLElement>(".card")!
    .cloneNode(true) as HTMLElement;

  const isUnavailable = product.price === null;

  const previewCard = new CardModalPreview(cardElement, {
    onClick: () => {
      if (isUnavailable) return;

      if (basketModel.hasItem(product.id)) {
        basketModel.removeItem(product.id);
      } else {
        basketModel.addItem(product);
      }

      previewCard.buttonText = basketModel.hasItem(product.id)
        ? "Удалить из корзины"
        : "В корзину";

      modal.closeModal();
    },
  });

  previewCard.buttonDisabled = isUnavailable;

  modal.render({
    content: previewCard.render({
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
      buttonText: isUnavailable
        ? "Недоступно"
        : basketModel.hasItem(product.id)
          ? "Удалить из корзины"
          : "В корзину",
    }),
  });

  modal.openModal();
});

// Обновление Basket
function updateBasket() {
  const cards = basketModel.getItems().map((product, index) => {
    const cardElement = basketCardTemplate.content
      .querySelector<HTMLElement>(".basket__item")!
      .cloneNode(true) as HTMLElement;

    const card = new CardBasket(cardElement, {
      onClick: () => {
        basketModel.removeItem(product.id);
      },
    });

    return card.render({
      title: product.title,
      price: product.price,
      index: index + 1,
    });
  });

  basketView.render({
    items: cards,
    total: basketModel.getTotalPrice(),
    buttonDisabled: basketModel.getItemCount() === 0,
  });

  header.counter = basketModel.getItemCount();
}

events.on("basket:changed", () => {
  updateBasket();
});

// Изменение Buyer
events.on("buyer:changed", () => {
  const errors = buyerModel.validateData();
  const buyer = buyerModel.getData();

  orderForm.render({
    payment: buyer.payment ?? "",
    address: buyer.address,
    buttonDisabled: Boolean(errors.payment || errors.address),
    error: errors.payment || errors.address || "",
  });

  contactsForm.render({
    email: buyer.email,
    phone: buyer.phone,
    buttonDisabled: Boolean(errors.email || errors.phone),
    error: errors.email || errors.phone || "",
  });
});

// Загрузка товаров с сервера
communication
  .getProducts()
  .then((response) => {
    productsModel.setItems(response.items);
    console.log("Каталог товаров с сервера:", productsModel.getItems());
  })
  .catch((error) => {
    console.error("Ошибка при загрузке товаров:", error);
  });
