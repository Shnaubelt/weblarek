# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Vite

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```
## Сборка

```
npm run build
```

или

```
yarn build
```
# Интернет-магазин «Web-Larёk»
«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и  отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Component
Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`constructor(container: HTMLElement)` - принимает ссылку на DOM элемент за отображение, которого он отвечает.

Поля класса:  
`container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - Главный метод класса. Он принимает данные, которые необходимо отобразить в интерфейсе, записывает эти данные в поля класса и возвращает ссылку на DOM-элемент. Предполагается, что в классах, которые будут наследоваться от `Component` будут реализованы сеттеры для полей с данными, которые будут вызываться в момент вызова `render` и записывать данные в необходимые DOM элементы.  
`setImage(element: HTMLImageElement, src: string, alt?: string): void` - утилитарный метод для модификации DOM-элементов `<img>`


#### Класс Api
Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`baseUrl: string` - базовый адрес сервера  
`options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get(uri: string): Promise<object>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер  
`post(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<object>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.  
`handleResponse(response: Response): Promise<object>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter
Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<string | RegExp, Set<Function>>)` -  хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void` - возвращает функцию, при вызове которой инициализируется требуемое в параметрах событие с передачей в него данных из второго параметра.

##### Данные

##### Интерфейс товара:
`interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}`

##### Интерфейс покупателя:
`interface IBuyer {
  payment: TPayment | null;
  email: string;
  phone: string;
  address: string;
}`

##### Интерфейс ответа сервера с товарами:
`interface IProductsResponse {
  total: number;
  items: IProduct[];
}`

##### Интерфейс заказа:
`interface IOrder extends Omit<IBuyer, 'payment'> {
  payment: TPayment;
  total: number;
  items: string[];
}`

##### Интерфейс ответа сервера после оформления заказа:
`interface IOrderResponse {
  id: string;
  total: number;
}`

##### Тип оплаты:
`type TPayment = "card" | "cash"` — допустимые способы оплаты.

##### Тип ошибок валидации:
`type Errors = Partial<Record<keyof IBuyer, string>>` — тип формирует сообщения об ошибках на основе ключей интерфейса IBuyer.

###### Модели данных (Model)

###### Класс Products (хранение товаров, которые можно купить в приложении)

Поля:
`items: IProduct[] = []` — хранит массив всех товаров. 
`selectedProduct: IProduct | null = null` — хранит товар, выбранный для подробного отображения. 

Методы:
`getItems(): IProduct[]` — получение копии массива всех товаров (items).
`setItems(items: IProduct[]): void` — принимает массив товаров и сохраняет его копию в поле `items`, а также обновляет выбранный товар.
`getProductById(id: string): IProduct | null` — ищет товар по ID в массиве items.
`getSelectedProduct(): IProduct | null` — возвращает товар из поля `selectedProduct`.
`setSelectedProduct(product: IProduct): void` — сохраняет переданный товар в поле `selectedProduct`.

###### Класс Basket (хранение товаров, которые пользователь выбрал для покупки)

Поля:
`items: IProduct[] = []` — массив товаров, выбранных покупателем для покупки.

Методы:
`getItems(): IProduct[]` — получение копии массива товаров, которые находятся в корзине.
`addItem(product: IProduct): void` — добавление товара, который был получен в параметре, в массив корзины.
`removeItem(id: string): void` — удаление товара, полученного в параметре из массива корзины.
`clearBasket(): void` — очистка корзины.
`getItemCount(): number` — получение количества товаров в корзине.
`getTotalPrice(): number` — получение стоимости всех товаров в корзине.
`hasItem(id: string): boolean` — проверка наличия товара в корзине по его id, полученного в параметр метода.

###### Класс Buyer (данные покупателя, которые тот должен указать при оформлении заказа)

Поля:
`payment: TPayment | null = null` — вид оплаты.
`address: string = ''` — адрес.
`phone: string = ''` — телефон.
`email: string = ''` — email.

Методы:
`setData(data: Partial<IBuyer>): void` — сохранение данных покупателя.
`getData(): IBuyer` — получение всех данных покупателя.
`clearData(): void` — очистка данных покупателя.
`validateData(): Errors` — валидация данных.

###### Слой коммуникации

###### Класс Communication

Использует композицию, чтобы выполнить запрос на сервер с помощью метода get класса Api и будет получать с сервера объект с массивом товаров.

Конструктор:
`constructor(private api: IApi)` — принимает экземпляр класса Api.

Методы:
`getProducts(): Promise<IProductsResponse>` — делает GET-запрос к эндпоинту `/product/` через метод `api.get()`.
`createOrder(order: IOrder): Promise<IOrderResponse>` — делает POST-запрос к эндпоинту `/order/` через метод `api.post()`.

###### Слой представления (View)

###### Класс Header (шапка страницы со счетчиком добавленных в корзину товаров и кнопкой перехода в корзину)

`constructor(container: HTMLElement, actions?: IHeaderActions)` — принимает HTML-элемент шапки сайта.

Поля:
`basketButton: HTMLButtonElement` — кнопка открытия корзины.
`counterElement: HTMLElement` — элемент счетчика товаров, добавленных в корзину.

Методы:
`set counter(value: number)` — устанавлиает в счетчик количество товаров, добавленных в корзину.

###### Класс Gallery (каталог товаров на странице)

`constructor(container: HTMLElement)` — принимает HTML-элемент области каталога.

Поля:
`catalogElement: HTMLElement` — список карточек товаров (каталог).

Методы:
`set catalog(items: HTMLElement[])`— устанавливает список товаров.

###### Класс Modal (оболочка модальных окон)

`constructor(container: HTMLElement, actions?: IModalActions)` — принимает HTML-элемент модального окна.

Поля:
`modalCloseButton: HTMLButtonElement` — кнопка закрытия модального окна.
`contentElement: HTMLElement` — изменяемое содержимое модального окна.

Методы:
`set content(value: HTMLElement)` — устанавлвает в модальное окно переданное содержимое.
`openModal(): void` - открытие модального окна.
`closeModal(): void` - закрытие модального окна.

###### Родительский класс BaseCard (общий родительский класс карточек)

`constructor(container: HTMLElement)` — принимает HTML-элемент карточки товара.

Поля:
`titleElement: HTMLElement` — элемент с названием товара.
`priceElement: HTMLElement` — элемент с ценой товара.

Методы:
`set title(value: string)` — устанавливает название товара.
`set price(value: number | null)` — устанавливает цену товара.

###### Дочерний класс CardCatalog (отображение одной карточки товара в общем каталоге на главной странице)
Наследует поля и методы класса BaseCard.

`constructor(container: HTMLElement, actions?: ICardActions)` — принимает HTML-элемент из шаблона, вызывает конструктор родительского класса Card.

Поля:
`categoryElement: HTMLElement` — элемент с категорией товара.
`imageElement: HTMLImageElement` — элемент с изображением товара.

Методы:
`set category(value: string)` — устанавливает категорию товара.
`set image(value: string)` — устанавливает изображение товара.

###### Дочерний класс CardModalPreview (отображение подробной информации о товаре, когда пользователь нажимает на карточку в каталоге)
Наследует поля и методы класса BaseCard.

`constructor(container: HTMLElement, actions?: ICardActions)` — принимает HTML-элемент из шаблона, вызывает конструктор родительского класса Card.

Поля:
`categoryElement: HTMLElement` — элемент с категорией товара.
`imageElement: HTMLImageElement` — элемент с изображением товара.
`descriptionElement: HTMLElement` — элемент с описанием товара.
`buyButton: HTMLButtonElement` — кнопка добавления или удаления товара.

Методы:
`set category(value: string)` — устанавливает категорию товара.
`set image(value: string)` — устанавливает изображение товара.
`set description(value: string)` — устанавливает описание товара.
`set buttonText(value: string)` — устанавливает текст в кнопке.
`set buttonDisabled(value: boolean)` — активирует и дезактивирует кнопку.

###### Дочерний класс CardBasket (отображение отдельного товара в корзине)
Наследует поля и методы класса BaseCard.

`constructor(container: HTMLElement, actions?: ICardActions)` — принимает HTML-элемент из шаблона, вызывает конструктор родительского класса Card.

Поля:
`indexElement: HTMLElement` — порядковый номер товара в корзине.
`deleteButton: HTMLButtonElement` — кнопка удаления товара.

Методы:
`set index(value: number)` — устанавливает порядковый номер товара в корзине.

###### Родительский класс BaseForm (общий родительский класс форм)

`constructor(container: HTMLFormElement, actions?: IFormActions)` — принимает HTML-элемент формы.

Поля:
`submitButton: HTMLButtonElement` - кнопка отправки формы или перехода к следующему шагу.
`errorForm: HTMLElement` - элемент для отображения ошибок.

Методы:
`set error(value: string)` — устанавливает текст ошибки.
`set buttonDisabled(value: boolean)` — активирует и дезактивирует кнопку.

###### Дочерний класс OrderForm (первый этап оформления заказа: выбор способа оплаты и ввод адреса доставки)
Наследует поля и методы класса BaseForm

`constructor(container: HTMLFormElement, actions?: IOrderFormActions)` — принимает HTML-элемент формы, вызывает конструктор родительского класса Form.

Поля:
`cardButton: HTMLButtonElement` - кнопка выбора оплаты онлайн.
`cashButton: HTMLButtonElement` - кнопка выбора оплаты при получении.
`addressInput: HTMLInputElement` - поле ввода адреса доставки.

Методы:
`set payment(value: TPayment | '')` — выделяет кнопку выбранного способа оплаты модификатором button_alt-active.
`set address(value: string)` — выводит адрес в поле ввода.

###### Дочерний класс ContactsForm (второй этап оформления заказа: ввод контактных данных покупателя)
Наследует поля и методы класса BaseForm

`constructor(container: HTMLFormElement, actions?: IContactsFormActions)` — принимает HTML-элемент формы, вызывает конструктор родительского класса Form.

Поля:
`emailInput: HTMLInputElement` - поле ввода почты покупателя.
`phoneInput: HTMLInputElement` - поле ввода телефона покупателя.

Методы:
`set email(value: string)` — устанавливает значение электронной почты в поле ввода.
`set phone(value: string)` — устанавливает значение номера телефона в поле ввода.

###### Класс Basket (корзина товаров)

`constructor(container: HTMLElement)` — принимает HTML-элемент корзины из шаблона.

Поля:
`listElement: HTMLElement` — список товаров в корзине.
`totalElement: HTMLElement` — общая стоимость товаров в корзине.
`orderButton: HTMLButtonElement` — кнопка оформления заказа.

Методы:
`set items(value: HTMLElement[])` — устанавливает список товаров в корзине.
`set total(value: number)` — устанавливает общую стоимость товаров.
`set buttonDisabled(value: boolean)` — активирует и дезактивирует кнопку.

###### Класс Success (экрана успешного оформления заказа)

`constructor(container: HTMLElement, actions?: ISuccessActions)` — принимает HTML-элемент из шаблона.

Поля:
`descriptionElement: HTMLElement` — элемент для отображения суммы заказа.
`closeButton: HTMLButtonElement` — кнопка возврата к каталогу товаров.

Методы:
`set total(value: number)` — устанавливает общую стоимость заказа.

###### События приложения

`products:changed` —	событие Products.setItems(), генерируется при обновлении списка товаров в каталоге.
`product:selected` —	событие Products.setSelectedProduct(),	генерируется при выборе товара для просмотра.

`basket:changed` —	событие Basket.addItem(),	генерируется при добавлении товара в корзину.
`basket:changed` —	событие Basket.removeItem(),	генерируется при удалении товара из корзины.
`basket:changed` —	событие Basket.clearBasket(),	генерируется при очистке корзины.

`buyer:changed` —	событие Buyer.setData(),	генерируется при изменении данных покупателя.
`buyer:changed` —	событие Buyer.clearData(),	генерируется при очистке данных покупателя.

###### Presenter
В данном проекте используется один Презентер, поскольку приложение состоит из одной страницы. Его логика размещается в основном файле main.ts, без создания отдельного класса.