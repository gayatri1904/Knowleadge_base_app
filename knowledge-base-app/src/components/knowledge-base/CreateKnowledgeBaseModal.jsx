import React, { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Select from "../ui/Select";
import { vectorStoreOptions, llmEmbeddingOptions } from "../../data/mockData";

const FormField = ({ label, required, children, htmlFor }) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={htmlFor}
      className="text-sm font-medium text-gray-700"
    >
      {label}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    {children}
  </div>
);

const CreateKnowledgeBaseModal = ({ isOpen, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    vectorStore: "qdrant",
    llmEmbeddingModel: "text-embedding-ada-002",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.vectorStore) newErrors.vectorStore = "Vector Store is required";
    if (!form.llmEmbeddingModel) newErrors.llmEmbeddingModel = "LLM Embedding Model is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(form);
    handleClose();
  };

  const handleClose = () => {
    setForm({
      name: "",
      description: "",
      vectorStore: "qdrant",
      llmEmbeddingModel: "text-embedding-ada-002",
    });
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create New Knowledge Base"
      subtitle="Best for quick answers from documents, websites and text files."
      footer={
        <div className="flex justify-end">
          <Button onClick={handleSubmit} size="md">
            Create
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        {/* Name */}
        <FormField label="Name (Cannot be edited later)" required htmlFor="kb-name">
          <input
            id="kb-name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Name"
            className={`border rounded-lg px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none transition-all
              focus:border-[#4F46E5] focus:ring-1 focus:ring-[#4F46E5]
              ${errors.name ? "border-red-400" : "border-gray-300"}`}
          />
          {errors.name && (
            <span className="text-xs text-red-500">{errors.name}</span>
          )}
        </FormField>

        {/* Description */}
        <FormField label="Description" htmlFor="kb-description">
          <textarea
            id="kb-description"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Description"
            rows={4}
            className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none resize-none
              focus:border-[#4F46E5] focus:ring-1 focus:ring-[#4F46E5] transition-all"
          />
        </FormField>

        {/* Vector Store */}
        <FormField label="Vector Store" required htmlFor="kb-vector-store">
          <Select
            id="kb-vector-store"
            value={form.vectorStore}
            onChange={(val) => handleChange("vectorStore", val)}
            options={vectorStoreOptions}
          />
          {errors.vectorStore && (
            <span className="text-xs text-red-500">{errors.vectorStore}</span>
          )}
        </FormField>

        {/* LLM Embedding Model */}
        <FormField label="LLM Embedding Model" required htmlFor="kb-llm">
          <Select
            id="kb-llm"
            value={form.llmEmbeddingModel}
            onChange={(val) => handleChange("llmEmbeddingModel", val)}
            options={llmEmbeddingOptions}
          />
          {errors.llmEmbeddingModel && (
            <span className="text-xs text-red-500">{errors.llmEmbeddingModel}</span>
          )}
        </FormField>
      </div>
    </Modal>
  );
};

export default CreateKnowledgeBaseModal;
