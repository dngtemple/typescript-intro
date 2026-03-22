import { useMemo} from 'react';
import { useQueryState } from 'nuqs'

// Custom hook for pagination logic
export default function usePagination<T>(items: T[], initialPageSize: number = 10, queryKey: string = 'pageSize', pageNumberKey:string="pageNumber") {
    const [currentPage, setCurrentPage] = useQueryState<number>(pageNumberKey,{
        defaultValue:0,
        parse: Number,
    });

    const [pageSize, setPageSize] = useQueryState<number>(queryKey,{
        defaultValue:initialPageSize,
        parse: Number,
    }); // Items per page

    // const [name, setName] = useQueryState('name')
    // Calculate total pages based on items and pageSize
    const totalPages = Math.ceil(items.length / pageSize);

    // Get the items to display for the current page
    const currentPageItems = useMemo(() => {
        const start = currentPage * pageSize;
        const end = start + pageSize;
        return items.slice(start, end);
    }, [items, currentPage, pageSize]);

    // Go to the next page if there is one
    const nextPage = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(currentPage + 1);
        }
    };

    // Go to the previous page if there is one
    const prevPage = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    // Check if we can go to the next page
    const canGoNext = () => currentPage < totalPages - 1;

    // Check if we can go to the previous page
    const canGoPrev = () => currentPage > 0;

    // Change the number of items per page
    const changePageSize = (newPageSize: number) => {
        setPageSize(newPageSize);
        setCurrentPage(0); // Reset to the first page when page size changes
    };

    // Jump to a specific page
    const goToPage = (page: number) => {
        if (page >= 0 && page < totalPages) {
            setCurrentPage(page);
        }
    };

    return {
        currentPageItems,
        totalPages,
        currentPage,
        pageSize,
        nextPage,
        prevPage,
        canGoNext,
        canGoPrev,
        changePageSize,
        goToPage,
    };
}
