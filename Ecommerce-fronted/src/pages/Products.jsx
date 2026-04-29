import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import FiltersSidebar from "../components/FiltersSidebar";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import SectionHeading from "../components/SectionHeading";
import { useAuth } from "../hooks/useAuth";
import { useShop } from "../hooks/useShop";
import { getDiscountedPrice } from "../utils/format";

const Products = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [priceLimit, setPriceLimit] = useState(250000);
  const [sortBy, setSortBy] = useState("featured");
  const { token } = useAuth();
  const { products, fetchProducts, loadingProducts } = useShop();

  useEffect(() => {
    if (token && !products.length) {
      fetchProducts();
    }
  }, [token]);

  const categories = [...new Set(products.map((item) => item.category))];

  const filteredProducts = useMemo(() => {
    const normalized = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.brand.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase());
      const matchesPrice = getDiscountedPrice(product) <= priceLimit;
      return matchesCategory && matchesQuery && matchesPrice;
    });

    switch (sortBy) {
      case "price-low":
        return [...normalized].sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b));
      case "price-high":
        return [...normalized].sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a));
      case "name":
        return [...normalized].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return normalized;
    }
  }, [products, query, selectedCategory, priceLimit, sortBy]);

  if (!token) {
    return (
      <EmptyState
        title="Product catalog is protected by your backend"
        description="Login first so we can call `/product/all` with your JWT token."
      />
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Catalog"
        title="Search, sort, and shop across the full inventory"
        description="Everything here is driven by your product API, with filters layered on top in the client."
      />

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <FiltersSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceLimit={priceLimit}
          setPriceLimit={setPriceLimit}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <div className="space-y-6">
          <SearchBar value={query} onChange={setQuery} />
          {loadingProducts ? (
            <Loader label="Loading products" />
          ) : filteredProducts.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState title="No products match these filters" description="Try another category, search word, or price range." />
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
