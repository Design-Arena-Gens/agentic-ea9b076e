export const LoadingSkeleton = ({ count = 1 }: { count?: number }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-6 animate-pulse">
          <div className="h-4 bg-dark-700 rounded w-1/4 mb-4" />
          <div className="h-6 bg-dark-700 rounded w-3/4 mb-3" />
          <div className="h-4 bg-dark-700 rounded w-1/2" />
        </div>
      ))}
    </div>
  );
};

export const TableSkeleton = () => {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="h-12 bg-dark-700" />
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex gap-4 p-4 border-t border-dark-700">
          <div className="h-4 bg-dark-700 rounded flex-1" />
          <div className="h-4 bg-dark-700 rounded flex-1" />
          <div className="h-4 bg-dark-700 rounded flex-1" />
        </div>
      ))}
    </div>
  );
};
