const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  indexOfLast,
  indexOfFirst,
  onPageChange,
}) => {
  if (totalItems === 0) return null;
  return (
    <div className="flex justify-between items-center">
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Showing {indexOfFirst + 1} - {Math.min(indexOfLast, totalItems)} of{" "}
        {totalItems}
      </p>
      <div className="flex gap-2">
        <button
          className="px-3 py-1 border rounded cursor-pointer disabled:opacity-50 dark:border-gray-600"
          disabled={currentPage === 1}
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i + 1)}
            disabled={currentPage === i + 1}
            className={`px-3 py-1 border rounded cursor-pointer dark:border-gray-600 ${currentPage === i + 1 ? "bg-indigo-600 text-white border-indigo-600" : ""}`}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="px-3 py-1 border rounded cursor-pointer disabled:opacity-50 dark:border-gray-600"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
