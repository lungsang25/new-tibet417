import { useState } from "react";

interface FilterState {
  sizes: string[];
  categories: string[];
  priceRange: [number, number];
}

interface Props {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const allSizes = ["S", "M", "L", "XL"];
const allCategories = [
  { value: "tops", label: "Tops" },
  { value: "jackets", label: "Jackets" },
  { value: "coats", label: "Coats" },
  { value: "dresses", label: "Dresses" },
];

const ProductFilters = ({ filters, onChange }: Props) => {
  const [priceMax, setPriceMax] = useState(filters.priceRange[1]);

  const toggleSize = (size: string) => {
    const sizes = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size];
    onChange({ ...filters, sizes });
  };

  const toggleCategory = (cat: string) => {
    const categories = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-lg font-semibold mb-3">Size</h3>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-3 py-1.5 text-sm border rounded-sm transition-colors ${
                filters.sizes.includes(size)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-foreground"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold mb-3">Type</h3>
        <div className="space-y-2">
          {allCategories.map((cat) => (
            <label key={cat.value} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.value)}
                onChange={() => toggleCategory(cat.value)}
                className="rounded border-border accent-primary"
              />
              <span className="text-foreground">{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold mb-3">Price Range</h3>
        <input
          type="range"
          min={0}
          max={200}
          value={priceMax}
          onChange={(e) => {
            const val = Number(e.target.value);
            setPriceMax(val);
            onChange({ ...filters, priceRange: [0, val] });
          }}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>$0</span>
          <span>${priceMax}</span>
        </div>
      </div>
    </div>
  );
};

export type { FilterState };
export default ProductFilters;
