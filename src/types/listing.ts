export type Listing = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: "new" | "like-new" | "used" | "refurbished";
  location: string;
  status: string;
  categoryId: string;
};
