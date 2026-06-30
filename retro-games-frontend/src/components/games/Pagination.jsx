export function Pagination({ currentPage, totalPages, hasPrevious, hasNext, onPageChange }) {
    if (totalPages <= 1) return null;
  
    const getPageNumbers = () => {
      const pages = [];
      const maxVisible = 5;
      let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
      let end = Math.min(totalPages, start + maxVisible - 1);
  
      if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1);
      }
  
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      return pages;
    };
  
    const pages = getPageNumbers();
  
    return (
      <nav className="pagination is-centered" role="navigation">
        <button 
          className="pagination-previous"
          disabled={!hasPrevious}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <i className="fas fa-chevron-left"></i> Назад
        </button>
  
        <button 
          className="pagination-next"
          disabled={!hasNext}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Вперед <i className="fas fa-chevron-right"></i>
        </button>
  
        <ul className="pagination-list">
          {/* Первая страница */}
          {pages[0] > 1 && (
            <>
              <li>
                <button className="pagination-link" onClick={() => onPageChange(1)}>1</button>
              </li>
              {pages[0] > 2 && (
                <li><span className="pagination-ellipsis">…</span></li>
              )}
            </>
          )}
  
          {/* Страницы */}
          {pages.map(page => (
            <li key={page}>
              <button 
                className={`pagination-link ${page === currentPage ? 'is-current' : ''}`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            </li>
          ))}
  
          {/* Последняя страница */}
          {pages[pages.length - 1] < totalPages && (
            <>
              {pages[pages.length - 1] < totalPages - 1 && (
                <li><span className="pagination-ellipsis">…</span></li>
              )}
              <li>
                <button className="pagination-link" onClick={() => onPageChange(totalPages)}>
                  {totalPages}
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>
    );
  }