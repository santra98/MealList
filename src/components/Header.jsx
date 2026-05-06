import { useState } from "react";

export default function Header({
  categories,
  activeCategory,
  onCategoryChange,
  onSearch,
  searchQuery,
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  const scrollToMeals = () => {
    document
      .getElementById("meals-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchChange = (e) => {
    onSearch(e.target.value);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    onSearch("");
  };

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: "rgba(255,252,240,0.96)",
        backdropFilter: "blur(12px)",
        borderColor: "#EFE0C0",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-xl"
              style={{ backgroundColor: "#F5C518" }}
            >
              🍽️
            </div>
            <span
              className="text-xl font-bold"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#1E130A",
              }}
            >
              FreshBite
            </span>
          </div>

          {!searchOpen && (
            <nav className="hidden md:flex items-center gap-1 flex-1 overflow-x-auto">
              <button
                onClick={() => onCategoryChange("All")}
                className="px-3 py-1.5 rounded-full text-sm transition-all whitespace-nowrap"
                style={{
                  backgroundColor:
                    activeCategory === "All" ? "#FEF0DC" : "transparent",
                  color: activeCategory === "All" ? "#E07B1A" : "#6B4A28",
                  fontWeight: activeCategory === "All" ? 700 : 500,
                }}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(cat)}
                  className="px-3 py-1.5 rounded-full text-sm transition-all whitespace-nowrap"
                  style={{
                    backgroundColor:
                      activeCategory === cat ? "#FEF0DC" : "transparent",
                    color: activeCategory === cat ? "#E07B1A" : "#6B4A28",
                    fontWeight: activeCategory === cat ? 700 : 500,
                  }}
                >
                  {cat}
                </button>
              ))}
            </nav>
          )}

          {searchOpen && (
            <div className="flex-1 flex items-center gap-2">
              <div
                className="flex-1 flex items-center rounded-full border px-3 py-1.5"
                style={{ borderColor: "#E07B1A", backgroundColor: "#fff" }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A0825A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="mr-2 flex-shrink-0"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search meals by name…"
                  className="flex-1 text-sm outline-none bg-transparent"
                  style={{ color: "#1E130A" }}
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearch("")}
                    className="ml-1 text-gray-400 hover:text-gray-600 flex-shrink-0"
                  >
                    ✕
                  </button>
                )}
              </div>
              <button
                onClick={closeSearch}
                className="text-xs font-medium px-3 py-1.5 rounded-full border whitespace-nowrap"
                style={{ borderColor: "#EFE0C0", color: "#6B4A28" }}
              >
                Cancel
              </button>
            </div>
          )}

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Search */}
            {!searchOpen && (
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors hover:bg-orange-50"
                style={{ borderColor: "#EFE0C0" }}
                title="Search meals"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#6B4A28"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            )}

            <button
              onClick={scrollToMeals}
              className="px-4 py-2 rounded-full text-sm font-semibold text-white transition-all hover:scale-105"
              style={{
                backgroundColor: "#E07B1A",
                boxShadow: "0 4px 14px rgba(224,123,26,0.35)",
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
