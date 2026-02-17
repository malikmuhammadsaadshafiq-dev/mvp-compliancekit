"use client";

import { cn, formatDate, getDaysUntil } from "@/lib/utils";
import { CheckCircle2, Circle, Trash2, AlertCircle, Clock } from "lucide-react";
import { useState } from "react";

export interface ComplianceItem {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: "pending" | "completed" | "overdue";
  category: string;
  priority: "high" | "medium" | "low";
}

interface ComplianceCardProps {
  item: ComplianceItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ComplianceCard({ item, onToggle, onDelete }: ComplianceCardProps) {
  const [isExiting, setIsExiting] = useState(false);
  const daysUntil = getDaysUntil(item.dueDate);
  
  const handleDelete = () => {
    setIsExiting(true);
    setTimeout(() => onDelete(item.id), 200);
  };

  const priorityColors = {
    high: "text-semantic-error",
    medium: "text-semantic-warning",
    low: "text-text-secondary",
  };

  const statusIcons = {
    pending: <Circle size={18} className="text-text-tertiary" />,
    completed: <CheckCircle2 size={18} className="text-semantic-success" />,
    overdue: <AlertCircle size={18} className="text-semantic-error" />,
  };

  return (
    <div
      className={cn(
        "bg-bg-raised border border-border-default rounded-8 p-4 group transition-all duration-150",
        isExiting && "animate-fade-out",
        item.status === "completed" && "opacity-60"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => onToggle(item.id)}
              className="flex-shrink-0 hover:scale-110 transition-transform"
            >
              {statusIcons[item.status]}
            </button>
            <h3 className={cn(
              "font-medium text-text-primary truncate",
              item.status === "completed" && "line-through text-text-secondary"
            )}>
              {item.title}
            </h3>
          </div>
          
          <p className="text-sm text-text-secondary mb-3 line-clamp-2">{item.description}</p>
          
          <div className="flex items-center gap-3 text-xs">
            <span className={cn("flex items-center gap-1 font-variant-numeric", priorityColors[item.priority])}>
              <Clock size={12} />
              {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)} Priority
            </span>
            <span className="text-text-tertiary">{item.category}</span>
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 p-1.5 text-text-tertiary hover:text-semantic-error hover:bg-semantic-error/10 rounded transition-all"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="mt-3 pt-3 border-t border-border-default flex items-center justify-between">
        <span className={cn(
          "text-xs font-variant-numeric",
          daysUntil < 0 ? "text-semantic-error" : daysUntil <= 7 ? "text-semantic-warning" : "text-text-secondary"
        )}>
          {daysUntil < 0 ? `${Math.abs(daysUntil)} days overdue` : 
           daysUntil === 0 ? "Due today" : 
           `${daysUntil} days remaining`}
        </span>
        <span className="text-xs text-text-tertiary font-variant-numeric">{formatDate(item.dueDate)}</span>
      </div>
    </div>
  );
}
