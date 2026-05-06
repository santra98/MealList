import { useState } from "react";

function InstructionText({ text }) {
  const [expanded, setExpanded] = useState(false);
  const SHORT = 120;
  const isLong = text.length > SHORT;
  return (
    <div>
      <p className="text-xs leading-relaxed" style={{ color: "#A0825A" }}>
        {expanded || !isLong ? text : text.slice(0, SHORT).trimEnd() + "…"}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-xs font-semibold mt-1 transition-colors hover:opacity-80"
          style={{ color: "#E07B1A" }}
        >
          {expanded ? "Show less ▲" : "Read more ▼"}
        </button>
      )}
    </div>
  );
}

function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = (meal[`strIngredient${i}`] || "").trim();
    const measure = (meal[`strMeasure${i}`] || "").trim();
    if (name) list.push({ name, measure });
  }
  return list;
}

export default function MealCard({ meal, index = 0 }) {
  const [showAllIngredients, setShowAllIngredients] = useState(false);

  const delay = Math.min(index, 11) * 55;
  const ingredients = getIngredients(meal);
  const tags = (meal.strTags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const link = meal.strYoutube || meal.strSource || "#";

  const PREVIEW = 5;
  const shown = showAllIngredients
    ? ingredients
    : ingredients.slice(0, PREVIEW);
  const remaining = ingredients.length - PREVIEW;

  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden border group opacity-0 animate-fade-up
                 transition-all duration-300"
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "forwards",
        backgroundColor: "#FFFFFF",
        borderColor: "#EFE0C0",
        boxShadow: "0 2px 12px rgba(30,19,10,0.06)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 12px 36px rgba(30,19,10,0.12)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 12px rgba(30,19,10,0.06)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{ height: "200px", backgroundColor: "#FFF5D0" }}
      >
        {meal.strMealThumb ? (
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🍽️
          </div>
        )}
        {meal.strCategory && (
          <span
            className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "#E07B1A", color: "#fff" }}
          >
            {meal.strCategory}
          </span>
        )}
        {meal.strArea && (
          <span
            className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: "#EAF4E0",
              color: "#4A7C2F",
              border: "1px solid #c3e6a8",
            }}
          >
            🌍 {meal.strArea}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <h3
          className="font-bold text-base leading-snug line-clamp-2"
          style={{ color: "#1E130A", fontFamily: "Playfair Display, serif" }}
        >
          {meal.strMeal}
        </h3>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: "#FFF5D0", color: "#6B4A28" }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {ingredients.length > 0 && (
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-1.5"
              style={{ color: "#A0825A" }}
            >
              Ingredients
            </p>
            <div className="flex flex-wrap gap-1.5">
              {shown.map(({ name, measure }, idx) => (
                <span
                  key={`${name}-${idx}`}
                  className="text-xs px-2.5 py-1 rounded-lg border font-medium"
                  style={{
                    backgroundColor: "#FFFCF0",
                    borderColor: "#EFE0C0",
                    color: "#6B4A28",
                  }}
                  title={measure ? `${measure} ${name}` : name}
                >
                  {measure ? `${measure} ` : ""}
                  {name}
                </span>
              ))}

              {!showAllIngredients && remaining > 0 && (
                <button
                  onClick={() => setShowAllIngredients(true)}
                  className="text-xs px-2.5 py-1 rounded-lg font-semibold transition-all hover:scale-105"
                  style={{
                    backgroundColor: "#FEF0DC",
                    color: "#E07B1A",
                    cursor: "pointer",
                  }}
                >
                  +{remaining} more
                </button>
              )}
              {showAllIngredients && (
                <button
                  onClick={() => setShowAllIngredients(false)}
                  className="text-xs px-2.5 py-1 rounded-lg font-semibold transition-all hover:scale-105"
                  style={{
                    backgroundColor: "#EFE0C0",
                    color: "#6B4A28",
                    cursor: "pointer",
                  }}
                >
                  Show less
                </button>
              )}
            </div>
          </div>
        )}

        {/* Instructions — expandable */}
        {meal.strInstructions && (
          <InstructionText text={meal.strInstructions} />
        )}

        {/* Footer */}
        <div
          className="flex items-center justify-between pt-2 mt-auto border-t"
          style={{ borderColor: "#EFE0C0" }}
        >
          <span className="text-xs font-mono" style={{ color: "#C4A882" }}>
            #{meal.idMeal || meal.id}
          </span>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl
                       transition-all hover:scale-105 text-white"
            style={{
              backgroundColor: "#E07B1A",
              boxShadow: "0 3px 10px rgba(224,123,26,0.3)",
            }}
          >
            {meal.strYoutube ? (
              <>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Watch
              </>
            ) : (
              <>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Recipe
              </>
            )}
          </a>
        </div>
      </div>
    </div>
  );
}
