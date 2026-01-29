import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center mt-6 items-center space-x-2">

      {/* PREV BUTTON */}
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className={`
          w-10 h-10 flex items-center justify-center rounded-md font-medium text-l
          ${currentPage === 1
            ? 'text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-800 hover:bg-green-400 hover:text-white cursor-pointer'
          }
          transition-colors duration-300
        `}
      >
        <AiOutlineLeft />
      </button>
      {/* PREV BUTTON */}

      {/* PAGE NUMBERS */}
      {pages.map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`
              w-10 h-10 flex items-center justify-center rounded-md font-medium
              ${isActive
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-800 hover:bg-green-400 hover:text-white'
              }
              transition-colors duration-300 cursor-pointer
            `}
          >
            {page}
          </button>
        );
      })}
      {/* PAGE NUMBERS */}

      {/* NEXT BUTTON */}
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className={`
          w-10 h-10 flex items-center justify-center rounded-md font-medium text-l
          ${currentPage === totalPages
            ? 'text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-800 hover:bg-green-400 hover:text-white cursor-pointer'
          }
          transition-colors duration-300
        `}
      >
        <AiOutlineRight />
      </button>
      {/* NEXT BUTTON */}

    </div>
  );
}
