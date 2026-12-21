import { ensureElement, cloneTemplate } from "./utils/utils";

import "./scss/styles.scss";

import { ProductsModel } from "./components/Models/ProductsModel";
import { BasketModel } from "./components/Models/BasketModel";
import { BuyerModel } from "./components/Models/BuyerModel";
import { Api } from "./components/base/Api";
import { Communication } from "./components/Models/Communication";
import { API_URL } from "./utils/constants";

import { EventEmitter } from "./components/base/Events";
import { Header } from "./components/View/Header";
import { Gallery } from "./components/View/Gallery";
import { CardCatalog } from "./components/View/CardCatalog";
import { CardModalPreview } from "./components/View/CardModalPreview";
import { CardBasket } from "./components/View/CardBasket";
import { Basket } from "./components/View/Basket";
import { OrderForm } from "./components/View/OrderForm";
import { ContactsForm } from "./components/View/ContactsForm";
import { Success } from "./components/View/Success";
import { Modal } from "./components/View/Modal";
import { IOrder, IProduct, TPayment } from "./types/index";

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
const productsModel = new ProductsModel(events);
const api = new Api(API_URL);
const communication = new Communication(api);
const basketModel = new BasketModel(events);
const buyerModel = new BuyerModel(events);

// Header
const header = new Header(headerContainer, {
  onBasketClick: () => {
    events.emit('header:basket-click');
  },
});
header.counter = basketModel.getItemCount();

// Gallery
const gallery = new Gallery(galleryContainer);

// Modal
const modal = new Modal(modalContainer);

// CardModalPreview
const previewCard = new CardModalPreview(
  cloneTemplate<HTMLElement>(
    ensureElement<HTMLTemplateElement>("#card-preview")
  ),
  {
    onClick: () => {
      const product = productsModel.getSelectedProduct();

      if (product) {
        events.emit('preview:toggle-basket', product);
      }
    },
  },
);

// Basket
const basketElement = cloneTemplate<HTMLElement>(basketTemplate);
const basketView = new Basket(basketElement, {
  onOrder: () => {
    events.emit('basket:order');
  },
});

// OrderForm
const orderElement = cloneTemplate<HTMLFormElement>(orderTemplate);

const orderForm = new OrderForm(orderElement, {
  onPaymentChange: (payment) => {
    events.emit('order:payment-change', {payment});
  },
  onAddressChange: (address) => {
    events.emit('order:address-change', {address});
  },
  onSubmit: () => {
    events.emit('order:submit');
  },
});

// ContactsForm
const contactsElement = cloneTemplate<HTMLFormElement>(contactsTemplate);

const contactsForm = new ContactsForm(contactsElement, {
  onEmailChange: (email) => {
    events.emit('contacts:email-change', {email});
  },
  onPhoneChange: (phone) => {
    events.emit('contacts:phone-change', {phone});
  },
  onSubmit: () => {
    events.emit('contacts:submit');
  },
});

// Success
const successElement = cloneTemplate<HTMLElement>(successTemplate);

const success = new Success(successElement, {
  onClose: () => {
    events.emit('success:close');
  },
});

// CardCatalog
events.on("products:changed", () => {
  const cards = productsModel.getItems().map((product) => {
    const card = new CardCatalog(
      cloneTemplate<HTMLElement>(catalogTemplate),
      {
        onClick: () => {
          events.emit('card:select', product);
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

  if (!product) {
    modal.closeModal();
    return;
  }

  const isUnavailable = product.price === null;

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
          : "Купить",
    }),
  });

  modal.openModal();
});

// Выбор товара в каталоге
events.on('card:select', (product: IProduct) => {
  productsModel.setSelectedProduct(product);
});

// Добавление или удаление товара из корзины
events.on('preview:toggle-basket', (product: IProduct) => {
  if (product.price === null) return;

  if (basketModel.hasItem(product.id)) {
    basketModel.removeItem(product.id);
  } else {
    basketModel.addItem(product);
  }

  modal.closeModal();
});

// Обновление Basket
function updateBasket() {
  const cards = basketModel.getItems().map((product, index) => {
    const cardElement = cloneTemplate<HTMLElement>(basketCardTemplate);

    const card = new CardBasket(cardElement, {
      onClick: () => {
        events.emit('basket:remove-item', {id: product.id});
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

// Удаление товара из корзины
events.on('basket:remove-item', ({id}: {id: string}) => {
  basketModel.removeItem(id);
});

// Открытие Basket
events.on('header:basket-click', () => {
    modal.render({
        content: basketView.render(),
    });

    modal.openModal();
});

// Оформление заказа
events.on('basket:order', () => {
  modal.render({
    content: orderForm.render(),
  });

  modal.openModal();
});

// Изменение способа оплаты
events.on('order:payment-change', ({payment}: {payment: TPayment}) => {
  buyerModel.setData({payment});
});

// Изменение адреса
events.on('order:address-change', ({address}: {address: string}) => {
  buyerModel.setData({address});
});

// Отправка первой формы
events.on('order:submit', () => {
  modal.render({
    content: contactsForm.render(),
  });
});

// Изменение электронной почты
events.on('contacts:email-change', ({email}: {email: string}) => {
  buyerModel.setData({email});
});

// Изменение телефона
events.on('contacts:phone-change', ({phone}: {phone: string}) => {
  buyerModel.setData({phone});
});

// Отправка второй формы
events.on('contacts:submit', () => {
  const buyer = buyerModel.getData();

  if (!buyer.payment) {
    return;
  }

  const order: IOrder = {
    payment: buyer.payment,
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
});

// Закрытие окна успешного заказа
events.on('success:close', () => {
  modal.closeModal();
});

// Изменение Buyer
events.on("buyer:changed", () => {
  const errors = buyerModel.validateData();
  const buyer = buyerModel.getData();

  orderForm.render({
    payment: buyer.payment,
    address: buyer.address,
    buttonDisabled: Boolean(errors.payment || errors.address),
    error: [errors.payment, errors.address].filter(Boolean).join('. '),
  });

  contactsForm.render({
    email: buyer.email,
    phone: buyer.phone,
    buttonDisabled: Boolean(errors.email || errors.phone),
    error: [errors.email, errors.phone].filter(Boolean).join('. '),
  });
});

events.emit('basket:changed');

events.emit('buyer:changed');

// Загрузка товаров с сервера
communication
  .getProducts()
  .then((response) => {
    productsModel.setItems(response.items);
  })
  .catch((error) => {
    console.error("Ошибка при загрузке товаров:", error);
  });
