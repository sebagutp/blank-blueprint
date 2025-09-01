export type ComparisonCardProps = {
  titlePrefix: string;
  brand: string;
  variant: "positive" | "negative";
  items: string[];
  className?: string;
};

export function ComparisonCard({
  titlePrefix,
  brand,
  variant,
  items,
  className,
}: ComparisonCardProps) {
  const isPositive = variant === "positive";

  const glowTint = isPositive
    ? "from-green-400/40 via-green-400/10"
    : "from-rose-400/40 via-rose-400/10";
  const chipClass = isPositive
    ? "bg-green-50 text-green-700 border-green-200"
    : "bg-rose-50 text-rose-700 border-rose-200";
  const iconWrapperClass = isPositive
    ? "bg-green-100 text-green-600"
    : "bg-rose-100 text-rose-600";

  return (
    <div
      className={[
        "group relative overflow-hidden rounded-2xl border-2 border-[var(--color-primary-purple)] p-4 sm:p-6 ring-1 ring-black/5",
        "bg-[var(--color-primary-offwhite2)] shadow-[4px_4px_0_0_var(--color-primary-purple)]",
        "transition-all duration-200 ease-out",
        "hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)]",
        "active:translate-x-[1px] active:translate-y-[1px] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]",
        className ?? "",
      ].join(" ")}
    >
      <div
        className={[
          "pointer-events-none absolute -inset-12 -z-10 rounded-[28px] opacity-0 blur-3xl",
          "transition-opacity duration-500",
          "bg-[radial-gradient(120%_120%_at_50%_-20%,var(--tw-gradient-stops),transparent)]",
          glowTint,
          "to-transparent group-hover:opacity-60",
        ].join(" ")}
      />

      <h3 className="mb-4 text-lg sm:text-xl font-bold text-[var(--color-primary-purple)] md:text-2xl lg:text-3xl xl:text-4xl">
        {titlePrefix}{" "}
        <span className="text-[var(--color-primary-red)]">{brand}</span>
      </h3>

      <ul className="space-y-3 sm:space-y-4">
        {items.map((text) => (
          <li
            key={text}
            className="flex items-start text-[var(--color-primary-purple)] text-sm sm:text-base"
          >
            {isPositive ? (
              <span
                className={`mt-0.5 mr-2 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${iconWrapperClass}`}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
            ) : (
              <span
                className={`mt-0.5 mr-2 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${iconWrapperClass}`}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </span>
            )}
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
