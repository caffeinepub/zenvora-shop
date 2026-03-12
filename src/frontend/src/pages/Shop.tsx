import { Input } from "@/components/ui/input";
import { useSearch } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { useAllProducts } from "../hooks/useQueries";
import { CATEGORIES } from "../lib/categoryImages";

const SHOP_SKELS = [
  "ss1",
  "ss2",
  "ss3",
  "ss4",
  "ss5",
  "ss6",
  "ss7",
  "ss8",
  "ss9",
];

export default function Shop() {
  const search = useSearch({ strict: false }) as { category?: string };
  const [activeCategory, setActiveCategory] = useState(
    search?.category ?? "All",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const { data: products, isLoading } = useAllProducts();

  useEffect(() => {
    document.title = "Shop — Zenvora";
  }, []);

  useEffect(() => {
    if (search?.category) setActiveCategory(search.category);
  }, [search?.category]);

  const filtered = useMemo(() => {
    if (!products) return [];
    let result = products;
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchTerm.trim()) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower),
      );
    }
    return result;
  }, [products, activeCategory, searchTerm]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
      <div className="mb-10">
        <h1 className="font-display font-black text-4xl sm:text-5xl mb-2">
          Shop
        </h1>
        <p className="text-muted-foreground">
          Explore our full collection of cutting-edge tech
        </p>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          data-ocid="shop.search_input"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9 bg-card border-border focus:border-primary/50"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat, i) => (
          <button
            type="button"
            key={cat}
            data-ocid={`shop.category_tab.${i + 1}`}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-sm font-semibold rounded-sm transition-all duration-200 ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground glow-orange-sm"
                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {!isLoading && (
        <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
          <SlidersHorizontal className="w-4 h-4" />
          <span>
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          </span>
        </div>
      )}

      {isLoading ? (
        <div
          data-ocid="product.loading_state"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SHOP_SKELS.map((k) => (
            <ProductSkeleton key={k} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="product.empty_state"
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div className="w-16 h-16 rounded-sm bg-card border border-border flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-muted-foreground" />
          </div>
          <h3 className="font-display font-bold text-lg mb-2">
            No products found
          </h3>
          <p className="text-muted-foreground text-sm">
            Try a different category or search term.
          </p>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          animate="show"
          variants={{
            show: { transition: { staggerChildren: 0.06 } },
            hidden: {},
          }}
        >
          {filtered.map((p, i) => (
            <motion.div
              key={String(p.id)}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <ProductCard product={p} index={i + 1} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </main>
  );
}
