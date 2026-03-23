export default function Loading() {
  return (
    <div className="animate-pulse w-full max-w-[1300px] mx-auto px-6 lg:px-12 py-24 min-h-[60vh]">
      <div className="h-10 bg-secondary/30 rounded w-1/4 mb-16 mx-auto"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col gap-4">
            <div className="w-full aspect-[4/5] bg-secondary/30 rounded"></div>
            <div className="h-4 bg-secondary/30 rounded w-1/3 mx-auto"></div>
            <div className="h-6 bg-secondary/30 rounded w-2/3 mx-auto"></div>
            <div className="h-4 bg-secondary/30 rounded w-1/4 mx-auto"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
