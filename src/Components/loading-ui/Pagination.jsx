import { ChevronLeft, ChevronRight, Ellipsis} from "lucide-react";


const Pagination = ({ page, setPage }) => {

    const base = "inline-flex size-9 items-center justify-center font-helvetica text-xs transition-colors hover:cursor-pointer";

    return (
      <nav aria-label="Pagination" className="flex items-center gap-1">
        <button
          onClick={() => page > 1 && setPage(page - 1)}
          className={`${base} text-neutral-500 hover:bg-neutral-100`}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <button
            onClick={() => setPage(n)}
            key={n}
            className={`${base} ${page == n && "border border-neutral-800 hover:bg-neutral-200 text-neutral-900"} text-neutral-600 hover:bg-neutral-100`}
          >
            {n}
          </button>
        ))}

        <button
          onClick={() => page < 10 && setPage(page + 1)}
          className={`${base} text-neutral-500 hover:bg-neutral-100`}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </nav>
    );
}


export default Pagination