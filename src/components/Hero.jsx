export default function Hero() {
  const scrollToMeals = () => {
    document
      .getElementById("meals-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "#F5C518" }}
    >
      <div
        className="absolute -top-10 -right-10 w-64 h-64 rounded-full opacity-20"
        style={{ backgroundColor: "#E07B1A" }}
      />
      <div
        className="absolute top-4 right-40 w-20 h-20 rounded-full opacity-15"
        style={{ backgroundColor: "#fff" }}
      />
      <div
        className="absolute -bottom-4 left-20 w-32 h-32 rounded-full opacity-10"
        style={{ backgroundColor: "#C0620E" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1 text-center lg:text-left">
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4"
              style={{
                backgroundColor: "rgba(255,255,255,0.35)",
                color: "#1E130A",
              }}
            >
              🌿 Fresh From The Kitchen
            </span>
            <h1
              className="text-4xl sm:text-5xl font-bold leading-tight mb-4"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#1E130A",
              }}
            >
              Discover Delicious <br />
              <span style={{ color: "#C0620E" }}>World Recipes</span>
            </h1>
            <p
              className="text-sm sm:text-base max-w-md mx-auto lg:mx-0 mb-7 leading-relaxed"
              style={{ color: "#3A2510" }}
            >
              Explore hundreds of mouth-watering meals from around the globe.
              Step-by-step instructions, fresh ingredients, and great flavours.
            </p>
            <button
              onClick={scrollToMeals}
              className="px-6 py-3 rounded-full font-semibold text-white text-sm
                         transition-all hover:scale-105 shadow-lg"
              style={{
                backgroundColor: "#E07B1A",
                boxShadow: "0 6px 20px rgba(192,98,14,0.4)",
              }}
            >
              Start Exploring
            </button>
          </div>

          <div className="flex-shrink-0 grid grid-cols-3 gap-3 lg:gap-4">
            {["🍛", "🥗", "🍜", "🥘", "🍲", "🫕", "🥙", "🍱", "🫔"].map(
              (emoji, i) => (
                <div
                  key={i}
                  className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center
                           text-3xl lg:text-4xl shadow-md transition-transform hover:scale-110"
                  style={{
                    backgroundColor:
                      i % 3 === 0
                        ? "rgba(255,255,255,0.7)"
                        : i % 3 === 1
                          ? "rgba(224,123,26,0.25)"
                          : "rgba(255,255,255,0.45)",
                    transform: `rotate(${((i % 5) - 2) * 3}deg)`,
                  }}
                >
                  {emoji}
                </div>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="relative h-12 -mb-1">
        <svg
          viewBox="0 0 1440 48"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,48 L0,20 C120,0 240,40 360,28 C480,16 600,0 720,8 C840,16 960,40 1080,32 C1200,24 1320,0 1440,16 L1440,48 Z"
            fill="#FFFCF0"
          />
        </svg>
      </div>
    </section>
  );
}
