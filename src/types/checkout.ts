export interface CheckoutOrderProduct {
  listingId: string | null;
  title: string;
  description: string;
  image: string | null;
  price: number;
  condition: string;
  categoryId: string;
  location: string;
  quantity: number;
}

export interface CheckoutOrderSeller {
  id: string;
  name: string;
  image: string | null;
  phone: string | null;
  location: string;
  isVerified: boolean;
}

export interface CheckoutOrderSummary {
  orderId: string;
  orderNumber: string | null;
  orderStatus: string;
  paymentStatus: string;
  canPay: boolean;
  unavailableReason: string | null;
  product: CheckoutOrderProduct;
  seller: CheckoutOrderSeller;
  shippingAddress: string;
  amount: number;
  currency: string;
  createdAt: string | null;
  updatedAt: string | null;
}
