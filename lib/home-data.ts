export type ProductListing = {
  id: string;
  image: string;
  imageAlt: string;
  price: string;
  title: string;
  location: string;
  condition: string;
  postedAt: string;
  featured?: boolean;
};

export const categories = [
  {
    name: "Electronics",
    icon: "/home/category-electronics.svg",
    summaryIcon: "/home/popular-camera.svg",
    listingCount: "3,240 listings",
  },
  {
    name: "Vehicles",
    icon: "/home/category-vehicles.svg",
    summaryIcon: "/home/popular-car-front.svg",
    listingCount: "1,850 listings",
  },
  {
    name: "Mobiles",
    icon: "/home/category-mobiles.svg",
    summaryIcon: "/home/popular-smartphone.svg",
    listingCount: "2,480 listings",
  },
  {
    name: "Computers",
    icon: "/home/category-computers.svg",
    summaryIcon: "/home/popular-laptop.svg",
    listingCount: "1,620 listings",
  },
  {
    name: "Furniture",
    icon: "/home/category-furniture.svg",
    summaryIcon: "/home/popular-armchair.svg",
    listingCount: "960 listings",
  },
  {
    name: "Fashion",
    icon: "/home/category-fashion.svg",
    summaryIcon: "/home/popular-shirt.svg",
    listingCount: "1,180 listings",
  },
  {
    name: "Services",
    icon: "/home/category-services.svg",
    summaryIcon: "/home/popular-wrench.svg",
    listingCount: "740 listings",
  },
  {
    name: "Jobs",
    icon: "/home/category-jobs.svg",
    summaryIcon: "/home/popular-briefcase.svg",
    listingCount: "520 listings",
  },
  {
    name: "Others",
    icon: "/home/category-others.svg",
    summaryIcon: "/home/popular-shapes.svg",
    listingCount: "890 listings",
  },
];

export const featuredListings: ProductListing[] = [
  {
    id: "iphone-13-128gb",
    image: "/home/product-iphone-13.png",
    imageAlt: "Blue and black smartphones on a light tabletop",
    price: "NPR 52,000",
    title: "iPhone 13 · 128 GB",
    location: "Baneshwor, Kathmandu",
    condition: "Like new",
    postedAt: "2 hours ago",
    featured: true,
  },
  {
    id: "macbook-air-m1-256gb",
    image: "/home/product-macbook-air-m1.png",
    imageAlt: "MacBook Air on a desk beside a plant and coffee",
    price: "NPR 72,000",
    title: "MacBook Air M1 · 256 GB",
    location: "Patan, Lalitpur",
    condition: "Like new",
    postedAt: "3 hours ago",
  },
];
