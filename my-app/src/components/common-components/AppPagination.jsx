import { useMemo } from 'react';
import { Stack, Button, Typography } from '@mui/material';
import ArrowLeftIcon from '../../assets/image/svgs/arrow-left.svg?react';
import ArrowRightIcon from '../../assets/image/svgs/arrow-right.svg?react';

export default function AppPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  pages,
  showEllipsis = true,
}) {
  const handlePageChange = (p) => {
    if (onPageChange && p !== currentPage && p <= totalPages) {
      onPageChange(p);
    }
  };

  const handlePrev = () => {
    if (onPageChange && currentPage > 1) {
      onPageChange(Math.max(1, currentPage - 1));
    }
  };

  const handleNext = () => {
    if (onPageChange && currentPage < totalPages) {
      onPageChange(Math.min(totalPages, currentPage + 1));
    }
  };

  // Generate 5 slots: if totalPages <= 5, always show slots [1, 2, 3, 4, 5]
  // Pages exceeding totalPages are disabled
  const pageNumbers = useMemo(() => {
    if (pages && Array.isArray(pages)) return pages;
    if (totalPages <= 5) {
      return [1, 2, 3, 4, 5];
    }
    // Dynamic sliding window of 5 pages when totalPages > 5
    if (currentPage <= 3) {
      return [1, 2, 3, 4, 5];
    }
    if (currentPage >= totalPages - 2) {
      return [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2];
  }, [pages, totalPages, currentPage]);

  const lastPageInList = pageNumbers[pageNumbers.length - 1];
  const shouldShowEllipsis = showEllipsis && totalPages > 5 && lastPageInList < totalPages;

  return (
    <Stack
      component="nav"
      aria-label="pagination navigation"
      direction="row"
      className="pagination-container"
    >
      {/* Previous Button */}
      <Button
        className="btn-page-nav"
        disabled={currentPage <= 1}
        onClick={handlePrev}
        startIcon={<ArrowLeftIcon width={13} height={13} style={{ flexShrink: 0 }} />}
      >
        Previous
      </Button>

      {/* Page Numbers (1-5 slots, disabled if > totalPages) */}
      {pageNumbers.map((p) => {
        const isDisabled = p > totalPages;
        return (
          <Button
            key={p}
            disabled={isDisabled}
            className={`page-num ${currentPage === p ? 'active' : ''}`}
            onClick={() => handlePageChange(p)}
            sx={{
              ...(isDisabled && {
                opacity: 0.35,
                color: '#8e9baf !important',
                cursor: 'not-allowed !important',
                pointerEvents: 'none',
              }),
            }}
          >
            {p}
          </Button>
        );
      })}

      {/* Dots Ellipsis & Last Page */}
      {shouldShowEllipsis && (
        <>
          <Typography component="span" className="page-dots">
            ...
          </Typography>
          <Button
            className={`page-num ${currentPage === totalPages ? 'active' : ''}`}
            onClick={() => handlePageChange(totalPages)}
          >
            {totalPages}
          </Button>
        </>
      )}

      {/* Next Button */}
      <Button
        className="btn-page-nav"
        disabled={currentPage >= totalPages}
        onClick={handleNext}
        endIcon={<ArrowRightIcon width={13} height={13} style={{ flexShrink: 0 }} />}
      >
        Next
      </Button>
    </Stack>
  );
}
