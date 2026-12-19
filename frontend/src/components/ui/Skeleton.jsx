export function Skeleton({ className = '', ...props }) {
  return (
    <div
      className={`
        animate-pulse bg-stone-200 rounded
        ${className}
      `}
      {...props}
    />
  );
}

export function BundleCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-pulse">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Skeleton className="h-5 w-32 mb-3" />
          <Skeleton className="h-4 w-48 mb-2" />
          <Skeleton className="h-4 w-56 mb-2" />
        </div>
        <Skeleton className="h-6 w-24 rounded-full shrink-0" />
      </div>
      <Skeleton className="h-4 w-full mt-4" />
      <div className="flex items-center gap-3 mt-4">
        <Skeleton className="h-8 w-20 rounded-lg" />
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>
    </div>
  );
}

export function ShelterCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-pulse">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Skeleton className="h-5 w-40 mb-2" />
          <Skeleton className="h-4 w-48 mb-3" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full shrink-0" />
      </div>
      <Skeleton className="h-3 w-full rounded mb-3" />
      <div className="flex items-center gap-4">
        <Skeleton className="h-8 w-24 rounded-lg" />
        <Skeleton className="h-8 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export function TableRowSkeleton({ columns = 6 }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className={`h-4 w-${i === 0 ? '24' : '32'}`} />
        </td>
      ))}
    </tr>
  );
}