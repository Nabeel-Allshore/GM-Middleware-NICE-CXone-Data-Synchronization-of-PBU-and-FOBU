import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { HistoryService } from "../service/historyService";
import debounce from "lodash/debounce";

export default function useSyncHistoryLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [stepStatus, setStepStatus] = useState("");

  const [currentPage, setCurrentPage] = useState(1); // 1-based index
  const [limit, setLimit] = useState(20);

  const [totalLogs, setTotalLogs] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Fetch logs from API with abort support for latest request only (debounced)
  const abortControllerRef = useRef(null);

  // Debounce fetchLogs to avoid race conditions and rapid calls
  const fetchLogs = useCallback(
    debounce(async (page, pageLimit, search, status) => {
      // Abort previous request if still running
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: pageLimit.toString(),
        });

        if (search?.trim()) params.append("search", search.trim());
        if (status?.trim()) params.append("stepStatus", status.trim());

        const res = await HistoryService.fetchHistoryLog(params, {
          signal: abortController.signal,
        });

        if (!res.success || !res.data.success) {
          const errorData = await res.json();
          throw new Error(errorData.error || "Failed to fetch history logs");
        }

        const response = res.data;

        setLogs(response.data || []);
        setTotalLogs(response.pagination?.totalRecords || 0);
        setTotalPages(response.pagination?.totalPages || 0);
        setCurrentPage(page);

        return response;
      } catch (err) {
        if (err.name === "AbortError") {
          // Request was aborted, do not update state
          return;
        }
        setError(err.message || "Unknown error");
        setLogs([]);
        throw err;
      } finally {
        setLoading(false);
      }
    }, 300), // 300ms debounce
    []
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const jobId = params.get("jobId");
    if (jobId) {
      setSearchQuery(jobId);
    }
  }, [window.location.search]);

  // On mount and when dependencies change, fetch data
  useEffect(() => {
    fetchLogs(currentPage, limit, searchQuery, stepStatus);
  }, [fetchLogs, currentPage, limit, searchQuery, stepStatus]);

  // Update search query and reset to page 1
  const updateSearchQuery = useCallback((query) => {
    setSearchQuery(query);
    setCurrentPage(1); // reset page
  }, []);

  // Update step status filter and reset to page 1
  const updateStepStatus = useCallback((status) => {
    setStepStatus(status);
    setCurrentPage(1); // reset page
  }, []);

  // Clear search and reset page
  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setCurrentPage(1);
  }, []);

  // Go to page (if valid)
  const goToPage = useCallback(
    (page) => {
      if (page >= 1 && page <= totalPages && page !== currentPage) {
        setCurrentPage(page);
      }
    },
    [currentPage, totalPages]
  );

  // Change page size and reset to page 1
  const changePageSize = useCallback((newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1);
  }, []);

  // Pagination info for UI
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
      isLastPage: currentPage === totalPages || totalPages === 0,
    };
  }, [currentPage, limit, totalLogs, totalPages]);

  const refreshLogs = useCallback(async () => {
    await fetchLogs(currentPage, limit, searchQuery, stepStatus);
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
    changePageSize,
    refreshLogs,
  };
}
