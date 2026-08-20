import type { FC } from 'react';
import ReactPaginate from 'react-paginate';
import css from './Pagination.module.css';

interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const Pagination: FC<PaginationProps> = ({
  pageCount,
  currentPage,
  onPageChange,
}) => {
  const handlePageClick = (selectedItem: { selected: number }): void => {
    onPageChange(selectedItem.selected + 1);
  };

  return (
    <ReactPaginate
      pageCount={pageCount}
      forcePage={currentPage - 1}
      onPageChange={handlePageClick}
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
      previousLabel="←"
      nextLabel="→"
      breakLabel="..."
      containerClassName={css.pagination}
      pageLinkClassName={css.pageLink}
      activeLinkClassName={css.active}
      previousLinkClassName={css.prevLink}
      nextLinkClassName={css.nextLink}
      breakLinkClassName={css.pageLink}
      disabledLinkClassName={css.disabled}
      renderOnZeroPageCount={null}
    />
  );
};

export default Pagination;
