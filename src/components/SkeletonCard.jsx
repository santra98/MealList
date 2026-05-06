export default function SkeletonCard() {
  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden border"
      style={{ backgroundColor: "#FFFFFF", borderColor: "#EFE0C0" }}
    >
      <div className="shimmer" style={{ height: "200px" }} />

      <div className="p-4 flex flex-col gap-3">
        <div>
          <div className="h-4 rounded-full shimmer w-full mb-1.5" />
          <div className="h-4 rounded-full shimmer w-3/4" />
        </div>
        <div className="flex gap-1.5">
          {[56, 68, 52].map((w, i) => (
            <div
              key={i}
              className="h-5 rounded-full shimmer"
              style={{ width: w }}
            />
          ))}
        </div>
        <div className="h-3 rounded-full shimmer w-28" />
        <div className="flex flex-wrap gap-1.5">
          {[64, 80, 56, 72, 60].map((w, i) => (
            <div
              key={i}
              className="h-7 rounded-lg shimmer"
              style={{ width: w }}
            />
          ))}
        </div>
        <div className="h-3 rounded-full shimmer w-full" />
        <div className="h-3 rounded-full shimmer w-4/5" />
        {/* Footer */}
        <div
          className="flex items-center justify-between pt-2 border-t"
          style={{ borderColor: "#EFE0C0" }}
        >
          <div className="h-3 rounded-full shimmer w-12" />
          <div className="h-7 rounded-xl shimmer w-16" />
        </div>
      </div>
    </div>
  );
}
