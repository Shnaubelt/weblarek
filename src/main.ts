import './scss/styles.scss';

import { Products } from './components/Models/ProductsModel';
import { Basket } from './components/Models/BasketModel';
import { Buyer } from './components/Models/BuyerModel';
import { apiProducts } from './utils/data';
import { Api } from './components/base/Api';
import { Communication } from './components/Models/Communication';
import { API_URL } from './utils/constants';

const productsModel = new Products();

//проверка работы моделей

productsModel.setItems(apiProducts.items);
console.log('Массив товаров из каталога: ', productsModel.getItems())


const basketModel = new Basket();

const product = productsModel .getProductById('c101ab44-ed99-4a54-990d-47aa2bb4e7d9');
console.log('Товар по ID:', product);
if (product) {
  productsModel.setSelectedProduct(product);
  console.log('Товар установлен как выбранный');
} else {
  console.log('Товар не найден');
};
const selected = productsModel.getSelectedProduct();
console.log('Текущий выбранный товар:', selected);
console.log('Совпадает ли с установленным?', selected === product);

console.log('Начальное содержимое корзины:', basketModel.getItems()); 

const firstProduct = productsModel.getItems()[0];
const secondProduct = productsModel.getItems()[1];

basketModel.addItem(firstProduct);
console.log('2. Корзина после добавления первого товара:', basketModel.getItems());
basketModel.addItem(secondProduct);
console.log('3. Корзина после добавления второго товара:', basketModel.getItems());
console.log('4. Количество товаров:', basketModel.getItemCount());
console.log('5. Общая стоимость:', basketModel.getTotalPrice());
console.log('6. Есть ли первый товар в корзине:', basketModel.hasItem(firstProduct.id));
basketModel.removeItem(firstProduct.id);
console.log('7. Корзина после удаления:', basketModel.getItems());
basketModel.clearBasket();
console.log('8. Корзина после очистки:', basketModel.getItems());
console.log('9. Количество товаров после очистки:', basketModel.getItemCount());


const buyerModel = new Buyer();
console.log('1. Начальные данные покупателя:', buyerModel.getData());

console.log('2. Ошибки валидации пустых данных:', buyerModel.validateData());
buyerModel.setData({
  payment: 'card',
  address: 'Санкт-Петербург, Московкий проспект, д. 1',
  phone: '+71234567890',
  email: 'test@mail.ru'
});
console.log('3. Данные покупателя после заполнения:', buyerModel.getData());
console.log('4. Ошибки валидации заполненных данных:', buyerModel.validateData());
buyerModel.setData({
  payment: 'cash'
});
console.log('5. Данные после изменения способа оплаты:', buyerModel.getData());
buyerModel.clearData();
console.log('6. Данные покупателя после очистки:', buyerModel.getData());

//проверка работы с сервером

const api = new Api(API_URL);
const communication = new Communication(api);
communication.getProducts()
  .then((response) => {
    productsModel.setItems(response.items);
    console.log('Каталог товаров с сервера:', productsModel.getItems());
  })
  .catch((error) => {
    console.error('Ошибка при загрузке товаров:', error);
  });