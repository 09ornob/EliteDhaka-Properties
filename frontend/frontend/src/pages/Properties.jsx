import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PROPERTIES } from "../data";

const TYPES = ["All", "Apartment", "Penthouse", "Villa", "Commercial", "Mansion"];
const AREAS = ["All", "Gulshan", "Banani", "Dhanmondi", "Purbachal", "Motijheel", "Old Dhaka"];

export default function Properties() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    type: searchParams.get("type") || "All",
    area: searchParams.get("area") || "All",
    budget: "All",
    beds: "All",
    sort: "default",
  });
  const [viewMode, setViewMode] = useState("grid");

  const filtered = useMemo(() => {
    let list = [...PROPERTIES];
    if (filters.type !== "All") list = list.filter((p) => p.type === filters.type);
    if (filters.area !== "All") list = list.filter((p) => p.area_name === filters.area);
    if (filters.beds !== "All") list = list.filter((p) => p.beds >= parseInt(filters.beds));
    if (filters.budget === "Under 10Cr") list = list.filter((p) => p.priceNum < 100000000);
    if (filters.budget === "10Cr – 20Cr") list = list.filter((p) => p.priceNum >= 100000000 && p.priceNum <= 200000000);
    if (filters.budget === "20Cr+") list = list.filter((p) => p.priceNum > 200000000);
    if (filters.sort === "price-asc") list.sort((a, b) => a.priceNum - b.priceNum);
    if (filters.sort === "price-desc") list.sort((a, b) => b.priceNum - a.priceNum);
    if (filters.sort === "area") list.sort((a, b) => b.area - a.area);
    return list;
  }, [filters]);

  const set = (k, v) => setFilters((f) => ({ ...f, [k]: v }));

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-[#0d141d]">
      {/* Hero */}
      <header
        className="relative h-80 flex items-center justify-center overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-playfair text-5xl font-bold text-white mb-4">Find Your Dream Property</h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Discover the most prestigious addresses in Bangladesh.
          </p>
        </div>
      </header>

      {/* Filters */}
      <section className="sticky top-20 z-30 bg-white/95 dark:bg-[#0d141d]/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm py-4 px-8">
        <div className="max-w-[1440px] mx-auto flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={filters.type}
              onChange={(e) => set("type", e.target.value)}
              className="bg-gray-50 dark:bg-[#19202a] border border-gray-200 dark:border-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-[#f2ca50] outline-none"
            >
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <select
              value={filters.area}
              onChange={(e) => set("area", e.target.value)}
              className="bg-gray-50 dark:bg-[#19202a] border border-gray-200 dark:border-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-[#f2ca50] outline-none"
            >
              {AREAS.map((a) => <option key={a}>{a}</option>)}
            </select>
            <select
              value={filters.budget}
              onChange={(e) => set("budget", e.target.value)}
              className="bg-gray-50 dark:bg-[#19202a] border border-gray-200 dark:border-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-[#f2ca50] outline-none"
            >
              <option value="All">Any Budget</option>
              <option>Under 10Cr</option>
              <option>10Cr – 20Cr</option>
              <option>20Cr+</option>
            </select>
            <select
              value={filters.beds}
              onChange={(e) => set("beds", e.target.value)}
              className="bg-gray-50 dark:bg-[#19202a] border border-gray-200 dark:border-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-[#f2ca50] outline-none"
            >
              <option value="All">Any Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
              <option value="5">5+ Beds</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={filters.sort}
              onChange={(e) => set("sort", e.target.value)}
              className="bg-gray-50 dark:bg-[#19202a] border border-gray-200 dark:border-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-[#f2ca50] outline-none"
            >
              <option value="default">Sort By</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area">Largest Area</option>
            </select>
            <div className="flex gap-1 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-2 ${viewMode === "grid" ? "bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00]" : "text-gray-500 dark:text-gray-400"}`}
              >
                <span className="material-symbols-outlined text-base">grid_view</span>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-2 ${viewMode === "list" ? "bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00]" : "text-gray-500 dark:text-gray-400"}`}
              >
                <span className="material-symbols-outlined text-base">view_list</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-8 max-w-[1440px] mx-auto">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-bold text-gray-900 dark:text-white">{filtered.length}</span> properties
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-700 mb-4 block">search_off</span>
            <h3 className="font-playfair text-2xl font-bold text-gray-900 dark:text-white mb-2">No properties found</h3>
            <p className="text-gray-500 text-sm">Try adjusting your filters to see more results.</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filtered.map((p) => (
              <PropertyListCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function PropertyCard({ property: p }) {
  return (
    <Link to={`/properties/${p.id}`} className="group block bg-white dark:bg-[#19202a] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-800">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={p.image}
          alt={p.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-[#f2ca50] text-[#3c2f00] px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm">
          {p.badge}
        </div>
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <span className="text-white font-bold font-playfair text-xl">{p.price}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-playfair text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#f2ca50] transition-colors mb-1">
          {p.title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 flex items-center gap-1">
          <span className="material-symbols-outlined text-base">location_on</span> {p.location}
        </p>
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-4">
          {p.beds > 0 && (
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-base">bed</span> {p.beds}
            </span>
          )}
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-base">bathtub</span> {p.baths}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-base">square_foot</span> {p.area.toLocaleString()} sqft
          </span>
          <span className="ml-auto text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-400">
            {p.type}
          </span>
        </div>
      </div>
    </Link>
  );
}

function PropertyListCard({ property: p }) {
  return (
    <Link
      to={`/properties/${p.id}`}
      className="group flex gap-6 bg-white dark:bg-[#19202a] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-800"
    >
      <div className="relative overflow-hidden w-64 flex-shrink-0">
        <img
          src={p.image}
          alt={p.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 bg-[#f2ca50] text-[#3c2f00] px-2 py-0.5 text-xs font-bold uppercase tracking-wider rounded-sm">
          {p.badge}
        </div>
      </div>
      <div className="flex-1 p-6 flex flex-col justify-center">
        <h3 className="font-playfair text-2xl font-bold text-gray-900 dark:text-white group-hover:text-[#f2ca50] transition-colors mb-1">
          {p.title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-3 flex items-center gap-1">
          <span className="material-symbols-outlined text-base">location_on</span> {p.location}
        </p>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{p.description}</p>
        <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
          {p.beds > 0 && (
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-base">bed</span> {p.beds} Beds
            </span>
          )}
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-base">bathtub</span> {p.baths} Baths
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-base">square_foot</span> {p.area.toLocaleString()} sqft
          </span>
        </div>
      </div>
      <div className="flex flex-col justify-center items-end p-6 border-l border-gray-100 dark:border-gray-800 w-40 flex-shrink-0">
        <div className="font-playfair text-2xl font-bold text-gray-900 dark:text-[#f2ca50] mb-2">{p.price}</div>
        <div className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-400">{p.type}</div>
      </div>
    </Link>
  );
}
