
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide-react";

export default function Pagination(props) {
  const base =
    "inline-flex size-9 items-center justify-center font-helvetica text-xs transition-colors hover:cursor-pointer";

  return (
    <nav aria-label="Pagination" className="flex items-center gap-1">
      <button
        className={`${base} text-neutral-500 hover:bg-neutral-100`}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>

      <button onClick={() => props.setPage(1)} className={`${base} bg-transparent border hover:bg-neutral-200 border-neutral-800 text-neutral-900 font-medium`}>
        1
      </button>

      {[2, 3, 4, 5].map((n) => (
        <button
          onClick={() => props.setPage(props.page + n)}
          onScroll={top}
          key={n}
          className={`${base} text-neutral-600 hover:bg-neutral-100`}
        >
          {n}
        </button>
      ))}

      <span className={`${base} text-neutral-400`}>
        <Ellipsis size={16} />
      </span>

      <button className={`${base} text-neutral-900 font-medium`}>
        8
      </button>

      <button
        className={`${base} text-neutral-500 hover:bg-neutral-100`}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
