import { useState, useCallback, useMemo, useEffect } from 'react';
import { LogService } from '../service/logService';


export default function useSyncLogs({
    defaultSearch=''
}) {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState(defaultSearch);
    const [stepStatus, setStepStatus] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(20);
    const [totalLogs, setTotalLogs] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const fetchLogs = useCallback(async (page = currentPage, pageLimit = limit, search = searchQuery, status = stepStatus) => {
        setLoading(true);
        setError(null);
        try {
            // Build URL with query parameters
            const params = new URLSearchParams({
                page: page.toString(),
                limit: pageLimit.toString(),
            });

            // Add optional parameters if they exist
            if (search?.trim()) {
                params.append('search', search.trim());
            }

            if (status?.trim()) {
                params.append('stepStatus', status.trim());
            }

            const res = await LogService.fetchLog(params)

            if (!res.success || !res.data.success) {
                const errorData = await res.data.json();
                throw new Error(errorData.error || 'Failed to fetch sync logs');
            }

            const response = res.data;
            setLogs(response.data || []);
            setTotalLogs(response.pagination?.totalLogs || 0);
            setTotalPages(response.pagination?.totalPages || 0);
            setCurrentPage(response.pagination?.currentPage || page);
            return response;
        } catch (err) {
            console.error('Fetch sync logs error:', err);
            setError(err.message || 'Unknown error');
            setLogs([]);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [currentPage, limit, searchQuery, stepStatus]);

    // Server-side search and filtering functions
    const updateSearchQuery = useCallback(async (query) => {
        setSearchQuery(query);
        // Reset to first page when searching
        await fetchLogs(1, limit, query, stepStatus);
    }, [fetchLogs, limit, stepStatus]);

    const clearSearch = useCallback(async () => {
        setSearchQuery('');
        // Reset to first page when clearing search
        await fetchLogs(1, limit, '', stepStatus);
    }, [fetchLogs, limit, stepStatus]);

    const updateStepStatus = useCallback(async (status) => {
        setStepStatus(status);
        // Reset to first page when filtering
        await fetchLogs(1, limit, searchQuery, status);
    }, [fetchLogs, limit, searchQuery]);

    const goToPage = useCallback(async (page) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            await fetchLogs(page, limit, searchQuery, stepStatus);
        }
    }, [fetchLogs, totalPages, currentPage, limit, searchQuery, stepStatus]);

    const goToNextPage = useCallback(async () => {
        if (currentPage < totalPages) {
            await goToPage(currentPage + 1);
        }
    }, [currentPage, totalPages, goToPage]);

    const goToPreviousPage = useCallback(async () => {
        if (currentPage > 1) {
            await goToPage(currentPage - 1);
        }
    }, [currentPage, goToPage]);

    const goToFirstPage = useCallback(async () => {
        if (currentPage !== 1) {
            await goToPage(1);
        }
    }, [currentPage, goToPage]);

    const goToLastPage = useCallback(async () => {
        if (currentPage !== totalPages && totalPages > 0) {
            await goToPage(totalPages);
        }
    }, [currentPage, totalPages, goToPage]);

    const refreshLogs = useCallback(async () => {
        await fetchLogs(currentPage, limit, searchQuery, stepStatus);
    }, [fetchLogs, currentPage, limit, searchQuery, stepStatus]);

    const changePageSize = useCallback(async (newLimit) => {
        setLimit(newLimit);
        // Reset to first page when changing page size
        await fetchLogs(1, newLimit, searchQuery, stepStatus);
    }, [fetchLogs, searchQuery, stepStatus]);

    // Pagination info
    const paginationInfo = useMemo(() => {
        const startItem = totalLogs === 0 ? 0 : (currentPage - 1) * limit + 1;
        const endItem = Math.min(currentPage * limit, totalLogs);

        return {
            startItem,
            endItem,
            totalLogs,
            currentPage,
            totalPages,
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1,
            isFirstPage: currentPage === 1,
            isLastPage: currentPage === totalPages || totalPages === 0
        };
    }, [currentPage, limit, totalLogs, totalPages]);

    // Load logs on mount and when dependencies change
    useEffect(() => {
        fetchLogs(currentPage, limit, searchQuery, stepStatus);
    }, [fetchLogs, currentPage, limit, searchQuery, stepStatus]);

    return {
        logs,
        loading,
        error,
        searchQuery,
        stepStatus,
        currentPage,
        limit,
        totalLogs,
        totalPages,
        paginationInfo,
        updateSearchQuery,
        updateStepStatus,
        clearSearch,
        goToPage,
        goToNextPage,
        goToPreviousPage,
        goToFirstPage,
        goToLastPage,
        changePageSize,
        refreshLogs
    };
};
