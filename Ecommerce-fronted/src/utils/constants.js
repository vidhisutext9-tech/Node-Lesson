export const API_BASE_URL =
  import.meta.env.VITE_BASE_URL || "http://localhost:3005";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name" },
];
