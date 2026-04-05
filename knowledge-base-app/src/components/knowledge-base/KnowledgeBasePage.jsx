import React, { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import KnowledgeBaseCard from "./KnowledgeBaseCard";
import CreateKnowledgeBaseModal from "./CreateKnowledgeBaseModal";
import Pagination from "./Pagination";
import SearchInput from "../ui/SearchInput";
import Button from "../ui/Button";
import { knowledgeBases as initialData } from "../../data/mockData";

const KnowledgeBasePage = () => {
  const [items, setItems] = useState(initialData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filter by search
  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [items, searchQuery]);

  // Paginate
  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const paginated = filtered.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleCreateSubmit = (formData) => {
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, "0")}/${String(
      today.getMonth() + 1
    ).padStart(2, "0")}/${today.getFullYear()}`;

    const newItem = {
      id: Date.now(),
      title: formData.name,
      description: formData.description || "No description provided.",
      createdOn: dateStr,
    };
    setItems((prev) => [newItem, ...prev]);
    setCurrentPage(1);
  };

  const handleRowsPerPageChange = (newRows) => {
    setRowsPerPage(newRows);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      {/* Page Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">Knowledge Base</h1>
        <div className="flex items-center gap-3">
          <SearchInput
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search..."
          />
          <Button onClick={() => setIsModalOpen(true)} size="md">
            <Plus size={16} />
            Create New
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-5">
        {paginated.length > 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginated.map((item) => (
                <KnowledgeBaseCard
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  createdOn={item.createdOn}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-4 border-t border-gray-100 pt-3">
              <Pagination
                totalRows={filtered.length}
                rowsPerPage={rowsPerPage}
                currentPage={currentPage}
                totalPages={totalPages}
                onRowsPerPageChange={handleRowsPerPageChange}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-gray-400">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" />
                <path d="M8 12h8M12 8v8" />
              </svg>
            </div>
            <p className="text-sm font-medium">No Knowledge Bases Found</p>
            <Button onClick={() => setIsModalOpen(true)} size="sm">
              <Plus size={14} />
              Create your first one
            </Button>
          </div>
        )}
      </div>

      {/* Create Modal */}
      <CreateKnowledgeBaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateSubmit}
      />
    </div>
  );
};

export default KnowledgeBasePage;
