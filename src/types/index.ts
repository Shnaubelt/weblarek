export type ApiPostMethods = "POST" | "PUT" | "DELETE";

export interface IApi {
  get<T extends object>(uri: string): Promise<T>;
  post<T extends object>(
    uri: string,
    data: object,
    method?: ApiPostMethods,
  ): Promise<T>;
}

export type TPayment = "card" | "cash";

export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
};

export interface IBuyer {
  payment: TPayment | null;
  email: string;
  phone: string;
  address: string;
};

export type Errors = Partial<Record<keyof IBuyer, string>>;

export interface IProductsResponse {
  total: number;
  items: IProduct[];
};

export interface IOrder extends Omit<IBuyer, 'payment'> {
  payment: TPayment;
  total: number;
  items: string[];
};

export interface IOrderResponse {
  id: string;
  total: number;
};


export interface IHeader {
    counter: number;
}
export interface IHeaderActions {
    onBasketClick?: () => void;
}


export interface IGallery {
    catalog: HTMLElement[];
}


export interface IModal {
    content: HTMLElement;
}
/*export interface IModalActions {
    onClose?: () => void;
}*/


export type TBaseCard = Pick<IProduct, 'title' | 'price'>;
export type TCatalogCard = TBaseCard & Pick<IProduct, 'image' | 'category'>;
export type TModelCard = TBaseCard & Pick<IProduct, 'image' | 'category' | 'description'> & {
    buttonText: string;
    buttonDisabled: boolean;
};
export type TCardBasket = TBaseCard & {
  index: number;
}
export interface ICardActions {
    onClick: (event: MouseEvent) => void;
}


export interface IBaseForm {
  buttonDisabled: boolean;
  error: string;
}
export type TOrderForm = IBaseForm & Pick<IBuyer, 'payment' | 'address'>;
export type TContactsForm = IBaseForm & Pick<IBuyer, 'email' | 'phone'>;
export interface IFormActions {
  onSubmit?: () => void;
}
export interface IOrderFormActions extends IFormActions {
  onPaymentChange?: (payment: TPayment) => void;
  onAddressChange?: (address: string) => void;
}
export interface IContactsFormActions extends IFormActions {
    onEmailChange?: (email: string) => void;
    onPhoneChange?: (phone: string) => void;
}


export interface IBasket {
    items: HTMLElement[];
    total: number;
    buttonDisabled: boolean;
}
export interface IBasketActions {
    onOrder?: () => void;
}


export interface ISuccess {
    total: number;
}
export interface ISuccessActions {
    onClose?: () => void;
}
