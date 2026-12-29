export type CafeFeature =
  | "wifi"
  | "sockets"
  | "quiet"
  | "petFriendly"
  | "kidsFriendly"
  | "outdoor"
  | "parking"
  | "delivery"
  | "vegan";

export interface CoffeeShop {
  id: number;
  photo: string;
  name: string;
  district: "Поділ" | "Шевченківський" | "Голосіївський" | "Печерський";
  average_check: string;
  closing_time: string;
  features: CafeFeature[];
}

export type CoffeeShops = CoffeeShop[];