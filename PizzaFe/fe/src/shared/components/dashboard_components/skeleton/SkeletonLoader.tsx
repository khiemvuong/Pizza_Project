interface SkeletonLoaderProps {
    rows?: number;
    className?: string;
    variant?: "table" | "card" | "stat";
}

function StatSkeleton() {
    return (
        <div className="bg-white p-6 rounded-2xl border border-charcoal/5 shadow-sm animate-pulse">
            <div className="flex justify-between items-start mb-4">
                <div className="w-11 h-11 bg-charcoal/5 rounded-xl" />
                <div className="w-14 h-6 bg-charcoal/5 rounded-full" />
            </div>
            <div className="w-24 h-3 bg-charcoal/5 rounded mb-2" />
            <div className="w-32 h-7 bg-charcoal/5 rounded" />
        </div>
    );
}

function TableRowSkeleton() {
    return <div className="h-14 bg-charcoal/5 rounded-xl" />;
}

function CardSkeleton() {
    return (
        <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden animate-pulse">
            <div className="h-40 bg-charcoal/5" />
            <div className="p-4 space-y-3">
                <div className="h-5 bg-charcoal/5 rounded w-3/4" />
                <div className="h-3 bg-charcoal/5 rounded w-full" />
                <div className="h-6 bg-charcoal/5 rounded-full w-20" />
            </div>
        </div>
    );
}

export default function SkeletonLoader({
    rows = 3,
    className = "",
    variant = "table",
}: SkeletonLoaderProps) {
    const items = Array.from({ length: rows });

    if (variant === "stat") {
        return (
            <div
                className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 ${className}`}
            >
                {items.map((_, i) => (
                    <StatSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (variant === "card") {
        return (
            <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ${className}`}
            >
                {items.map((_, i) => (
                    <CardSkeleton key={i} />
                ))}
            </div>
        );
    }

    return (
        <div className={`p-6 space-y-4 animate-pulse ${className}`}>
            {items.map((_, i) => (
                <TableRowSkeleton key={i} />
            ))}
        </div>
    );
}
