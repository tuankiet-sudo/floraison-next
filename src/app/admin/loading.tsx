export default function AdminLoading() {
  return (
    <div className="animate-pulse w-full max-w-6xl">
      <div className="h-8 bg-secondary/20 rounded w-1/4 mb-16"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-secondary/10 rounded-xl border border-border"></div>
        ))}
      </div>

      <div className="h-96 bg-secondary/10 rounded-xl border border-border w-full"></div>
    </div>
  );
}
