import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MealCard from "./components/MealCard";
import SkeletonCard from "./components/SkeletonCard";

const API_URL = "https://api.freeapi.app/api/v1/public/meals";

export default function App() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const load = () => {
    setError(null);
    setLoading(true);
    setMeals([]);
    fetch(API_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json) => {
        const items = json?.data?.data;
        if (!Array.isArray(items) || !items.length) throw new Error("No meals");
        setMeals(items);
        const cats = [
          ...new Set(items.map((m) => m.strCategory).filter(Boolean)),
        ]
          .filter((c) => c.toLowerCase() !== "pork")
          .slice(0, 6);
        setCategories(cats);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load meals. Please try again.");
        setLoading(false);
      });
  };

  useEffect(() => {
    load();
  }, []);

  // Filter by category AND search query
  const filtered = meals.filter((m) => {
    const matchCat =
      activeCategory === "All" || m.strCategory === activeCategory;
    const matchSearch =
      !searchQuery ||
      m.strMeal?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSearchQuery("");
  };

  return (
    <div style={{ backgroundColor: "#FFFCF0", minHeight: "100vh" }}>
      <Header
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />
      <Hero />

      <main
        id="meals-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      >
        {!loading && !error && (
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2
                className="text-2xl font-bold"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#1E130A",
                }}
              >
                {searchQuery
                  ? `Search: "${searchQuery}"`
                  : activeCategory === "All"
                    ? "Featured Meals"
                    : `${activeCategory} Meals`}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: "#A0825A" }}>
                {filtered.length} recipe{filtered.length !== 1 ? "s" : ""} found
              </p>
            </div>
            {(activeCategory !== "All" || searchQuery) && (
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:scale-105"
                style={{
                  borderColor: "#EFE0C0",
                  color: "#E07B1A",
                  backgroundColor: "#FEF0DC",
                }}
              >
                ✕ Clear filter
              </button>
            )}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array(8)
              .fill(null)
              .map((_, i) => (
                <SkeletonCard key={i} />
              ))}
          </div>
        )}

        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
            <div className="text-7xl">🍽️</div>
            <h3
              className="text-2xl font-bold"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#1E130A",
              }}
            >
              Kitchen's closed!
            </h3>
            <p className="text-sm" style={{ color: "#A0825A" }}>
              {error}
            </p>
            <button
              onClick={load}
              className="px-6 py-3 rounded-full font-semibold text-white mt-2 transition-all hover:scale-105"
              style={{ backgroundColor: "#E07B1A" }}
            >
              Try again
            </button>
          </div>
        )}

        {!loading &&
          !error &&
          (filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-6xl mb-4">🔍</p>
              <p
                className="font-semibold text-lg mb-1"
                style={{ color: "#1E130A" }}
              >
                No meals found
              </p>
              <p className="text-sm mb-4" style={{ color: "#A0825A" }}>
                {searchQuery
                  ? `No results for "${searchQuery}"`
                  : "No meals in this category"}
              </p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="text-sm font-semibold underline"
                style={{ color: "#E07B1A" }}
              >
                Show all meals
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((meal, i) => (
                <MealCard key={meal.idMeal || meal.id} meal={meal} index={i} />
              ))}
            </div>
          ))}
      </main>

      <footer
        className="text-center py-8 text-sm mt-10 border-t"
        style={{ color: "#A0825A", borderColor: "#EFE0C0" }}
      >
        Powered by{" "}
        <span style={{ color: "#E07B1A", fontWeight: 700 }}>FreeAPI</span> ·
        FreshBite 🍽️
      </footer>
    </div>
  );
}
