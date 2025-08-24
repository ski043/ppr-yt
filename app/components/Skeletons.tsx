// Loading fallback components
export function DynamicContentSkeleton() {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 animate-pulse">
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded mb-3 w-48"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2 w-32"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
      <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mt-2 w-full"></div>
    </div>
  );
}

export function ServerStatsSkeleton() {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 animate-pulse">
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded mb-3 w-40"></div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mb-1 w-20"></div>
          <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
        </div>
        <div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mb-1 w-24"></div>
          <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
        </div>
      </div>
      <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mt-2 w-full"></div>
    </div>
  );
}

export function AuthSkeleton() {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 animate-pulse w-full">
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded mb-3 w-40"></div>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
        </div>
      </div>
      <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
    </div>
  );
}
