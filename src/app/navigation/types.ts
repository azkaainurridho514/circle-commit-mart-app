export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  DriverTab: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type DriverTabParamList = {
  Beranda: undefined;
  Produk: undefined;
  Pesanan: undefined;
  Akun: undefined;
};

export type OrdersStackParamList = {
  OrderList: undefined;
  OrderDetail: { orderId: string };
};
