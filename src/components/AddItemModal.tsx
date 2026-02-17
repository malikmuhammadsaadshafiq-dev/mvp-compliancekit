"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    description: string;
    dueDate: string;
    category: string;
    priority: "high" | "medium" | "low";
  }) => void;
}

export function AddItemModal({ isOpen, onClose, onSubmit }: AddItemModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
    category: "",
    priority: "medium" as const,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.dueDate) newErrors.dueDate = "Due date is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      setFormData({ title: "", description: "", dueDate: "", category: "", priority: "medium" });
      setErrors({});
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-bg-raised border border-border-default rounded-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-border-default">
          <h2 className="text-lg font-semibold text-text-primary">Add Compliance Item</h2>
          <button onClick={onClose} className="p-1 hover:bg-bg-hover rounded text-text-secondary">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              Title <span className="text-semantic-error">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Dental License Renewal"
              className={cn(
                "w-full h-9 px-3 bg-transparent border rounded-6 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none transition-colors",
                errors.title ? "border-semantic-error" : "border-border-default focus:border-accent"
              )}
            />
            {errors.title && <p className="mt-1.5 text-xs text-semantic-error">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="e.g., Annual renewal required by state dental board"
              rows={3}
              className="w-full px-3 py-2 bg-transparent border border-border-default rounded-6 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              Due Date <span className="text-semantic-error">*</span>
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className={cn(
                "w-full h-9 px-3 bg-transparent border rounded-6 text-sm text-text-primary focus:outline-none transition-colors",
                errors.dueDate ? "border-semantic-error" : "border-border-default focus:border-accent"
              )}
            />
            {errors.dueDate && <p className="mt-1.5 text-xs text-semantic-error">{errors.dueDate}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              Category <span className="text-semantic-error">*</span>
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              placeholder="e.g., Licensing, OSHA, HIPAA"
              className={cn(
                "w-full h-9 px-3 bg-transparent border rounded-6 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none transition-colors",
                errors.category ? "border-semantic-error" : "border-border-default focus:border-accent"
              )}
            />
            {errors.category && <p className="mt-1.5 text-xs text-semantic-error">{errors.category}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Priority</label>
            <div className="flex gap-2">
              {(["low", "medium", "high"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority: p })}
                  className={cn(
                    "flex-1 h-8 text-xs font-medium rounded-6 border transition-colors capitalize",
                    formData.priority === p
                      ? "bg-accent text-white border-accent"
                      : "bg-transparent text-text-secondary border-border-default hover:border-border-strong"
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-9 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-hover rounded-6 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-9 text-sm font-medium bg-accent hover:bg-accent-hover text-white rounded-6 transition-colors"
            >
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
