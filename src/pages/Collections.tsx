import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ProductFilters, { type FilterState } from "@/components/ProductFilters";
import { products } from "@/data/products";

const Collections = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const categoryParam = searchParams.get("category") || "";

  const [filters, setFilters] = useState<FilterState>({
    sizes: [],
    categories: categoryParam ? [categoryParam] : [],
    priceRange: [0, 200],
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(p.category)) return false;
      if (filters.sizes.length > 0 && !p.sizes.some((s) => filters.sizes.includes(s))) return false;
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false;
      return true;
    });
  }, [filters, searchQuery]);

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-foreground mb-2">
          {searchQuery ? `Search: "${searchQuery}"` : "All Collections"}
        </h1>
        <p className="text-muted-foreground">{filtered.length} products</p>
      </div>

      {/* Mobile filter toggle */}
      <button
        onClick={() => setShowMobileFilters(!showMobileFilters)}
        className="lg:hidden flex items-center gap-2 mb-6 text-sm font-medium text-foreground border border-border px-4 py-2 rounded-sm"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filters
      </button>

      <div className="flex gap-10">
        {/* Sidebar filters - desktop */}
        <aside className="hidden lg:block w-60 flex-shrink-0">
          <ProductFilters filters={filters} onChange={setFilters} />
        </aside>

        {/* Mobile filters overlay */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 bg-card lg:hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-display text-lg font-semibold">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 overflow-y-auto h-[calc(100%-60px)]">
              <ProductFilters filters={filters} onChange={setFilters} />
            </div>
          </div>
        )}

        {/* Products grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <p className="text-muted-foreground text-center py-12">No products found matching your filters.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collections;
