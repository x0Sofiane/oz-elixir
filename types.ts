export interface Product {
  id: string;
  name: string;
  scent: string;
  description: string;
  price: number;
  image: string;
  volume: string;
}

export interface CartItem extends Product {
  quantity: number;
}
