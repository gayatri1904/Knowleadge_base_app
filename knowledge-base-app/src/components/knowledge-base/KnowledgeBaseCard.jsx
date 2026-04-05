import React, { useState } from "react";
import { MoreVertical } from "lucide-react";

const KnowledgeBaseCard = ({ title, description, createdOn }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md hover:border-gray-300 transition-all duration-200 relative">
      {/* Card Header */}
      <div className="flex items-start justify-between">
        <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-gray-400 hover:text-gray-600 p-0.5 rounded transition-colors"
          >
            <MoreVertical size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-6 z-10 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[120px]">
              {["View", "Edit", "Delete"].map((action) => (
                <button
                  key={action}
                  onClick={() => setMenuOpen(false)}
                  className={`w-full text-left px-3 py-1.5 text-sm hover:bg-gray-50 ${
                    action === "Delete" ? "text-red-500" : "text-gray-700"
                  }`}
                >
                  {action}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed flex-1">{description}</p>

      {/* Footer */}
      <div className="pt-2 border-t border-gray-100">
        <span className="text-xs text-gray-400">
          Created On:{" "}
          <span className="font-medium text-gray-600">{createdOn}</span>
        </span>
      </div>
    </div>
  );
};

export default KnowledgeBaseCard;
